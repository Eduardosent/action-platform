import { NextRequest, NextResponse } from "next/server";
import { s3Client } from "@/config";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { supabaseServer } from "@/config/supabase-server"; 
import { getAuthContext } from "@/utils/server";

export async function POST(req: NextRequest) {
  const { user, status: authStatus, error: authError } = await getAuthContext(req)
  if(!user) return NextResponse.json({ data: null, error: authError }, { status: authStatus });

  try {
    const formData = await req.formData();
    
    // 1. Data extraction
    const user_id = user.id;
    const title = formData.get("title") as string;
    const symbol = (formData.get("symbol") as string)?.toUpperCase();
    const description = formData.get("description") as string;
    const target_funding = formData.get("target_funding") as string;
    const total_shares = formData.get("total_shares") as string;
    const share_price = formData.get("share_price") as string;
    const purchase_limit = formData.get("purchase_limit") as string;
    
    const files = formData.getAll("images") as File[];
    const docFiles = formData.getAll("documents") as File[];

    // Basic validation
    if (!user_id || !symbol || files.length === 0) {
      return NextResponse.json({ error: "Missing required fields or images" }, { status: 400 });
    }

    const imageUrls: string[] = [];
    const documentUrls: string[] = [];
    const initialPath = `proposals/${symbol.toLowerCase()}`

    // 2. Cloudflare R2 Upload Process
    
    // IMAGES: Sequential naming structure
    await Promise.all(
      files.map(async (file, index) => {
        if (file.size === 0) return;

        const buffer = Buffer.from(await file.arrayBuffer());
        const extension = file.name.split('.').pop() || 'png';
        
        // Structure: proposals/SYMBOL/1.png
        const fileName = `${initialPath}/${index + 1}.${extension}`;
        
        await s3Client.send(
          new PutObjectCommand({
            Bucket: 'action',
            Key: fileName,
            Body: buffer,
            ContentType: file.type,
          })
        );
        
        imageUrls.push(fileName);
      })
    );

    // DOCUMENTS: Keeping original filenames
    await Promise.all(
      docFiles.map(async (file) => {
        if (file.size === 0) return;

        const buffer = Buffer.from(await file.arrayBuffer());
        const originalName = file.name;
        const docPath = `${initialPath}/documents/${originalName}`;
        
        await s3Client.send(
          new PutObjectCommand({
            Bucket: 'action',
            Key: docPath,
            Body: buffer,
            ContentType: file.type,
          })
        );
        
        documentUrls.push(docPath);
      })
    );

    // 3. Database Insertion
    const { data, error } = await supabaseServer
      .from("project_proposals")
      .insert({
        user_id,
        title,
        symbol,
        description,
        target_funding: parseInt(target_funding),
        total_shares: parseInt(total_shares),
        share_price: parseInt(share_price),
        purchase_limit_percentage: purchase_limit ? parseInt(purchase_limit) : null,
        image_urls: imageUrls,
        document_urls: documentUrls,
        status: "pending"
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase Error:", error);
      return NextResponse.json({ error: "Failed to save proposal to database" }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: "Proposal submitted successfully",
      data 
    });

  } catch (err: any) {
    console.error("Critical Endpoint Error:", err);
    return NextResponse.json({ error: err.message || "An unexpected error occurred" }, { status: 500 });
  }
}