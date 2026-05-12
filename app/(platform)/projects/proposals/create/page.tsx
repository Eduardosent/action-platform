'use client'

import React, { useState, useMemo } from 'react'
import { ArrowLeft, Upload, Image as ImageIcon, FileText, X, Send, Info } from 'lucide-react'
import { ElevatedButton, TextBack } from '@/components/platform/ui'
import { useCreateProposal } from '@/hooks/queries/use-create-proposal'
import { Input, Textarea } from '@/components/forms/inputs'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Proposal, ProposalFormValues, proposalSchema } from '@/types/forms/create-proposal'

export default function CreateProposalPage() {
    const { mutate: createProposal, isPending} = useCreateProposal()
    const [images, setImages] = useState<File[]>([])
    const [docs, setDocs] = useState<File[]>([])
    
const { 
    register, 
    handleSubmit, 
    watch, 
    setValue, 
    formState: { errors }
} = useForm({
    resolver: zodResolver(proposalSchema),
})
    const funding = watch('target_funding')
    const shares = watch('total_shares')
    const buyLimit = watch('purchase_limit')

    const sharePrice = useMemo(() => {
        return (funding > 0 && shares > 0) ? (funding / shares).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'
    }, [funding, shares])

const maxTokensPerUser = useMemo(() => {
    const s = Number(shares) || 0
    const l = Number(buyLimit) || 0 
    return (s > 0 && l > 0) ? Math.floor(s * (l / 100)) : 0
}, [shares, buyLimit])

// 2. Modifica handleFileChange para que actualice el formulario
const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'doc') => {
    if (e.target.files) {
        const newFiles = Array.from(e.target.files)
        if (type === 'image') {
            const updated = [...images, ...newFiles]
            setImages(updated)
            setValue('images', updated, { shouldValidate: true }) // Avisa a Zod
        } else {
            const updated = [...docs, ...newFiles]
            setDocs(updated)
            setValue('documents', updated, { shouldValidate: true }) // Avisa a Zod
        }
    }
}

// 3. Haz lo mismo en removeFile
const removeFile = (index: number, type: 'image' | 'doc') => {
    if (type === 'image') {
        const updated = images.filter((_, i) => i !== index)
        setImages(updated)
        setValue('images', updated, { shouldValidate: true })
    } else {
        const updated = docs.filter((_, i) => i !== index)
        setDocs(updated)
        setValue('documents', updated, { shouldValidate: true })
    }
}

const onSubmit = (values: ProposalFormValues) => {
    // 1. Transform to formData
    const request = new Proposal(values); 
    // 2. Ejecutamos la mutación
    createProposal(request);
  };

    return (
        <div className="max-w-5xl mx-auto pb-24 px-4 lg:px-0">
            <TextBack to='proposals' className='mb-4'></TextBack>

            <div className="flex flex-col gap-12">
                <div className="flex flex-col gap-4">
                    <h1 className="text-4xl font-bold text-foreground tracking-tight">Submit Project Proposal</h1>
                    <p className="text-text-secondary text-base max-w-3xl leading-relaxed">
                        Complete the form below to submit your project for review. Ensure all financial 
                        targets are accurate for the <span className="text-foreground font-bold">Action Protocol</span> validation.
                    </p>
                </div>

                <form className="flex flex-col gap-12" onSubmit={handleSubmit(onSubmit)}>
                    <section className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <div className="h-[1px] flex-1 bg-border" />
                            <h2 className="text-[11px] font-black text-text-secondary uppercase tracking-[0.2em]">General Information</h2>
                            <div className="h-[1px] flex-1 bg-border" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-8">
                            <div className="md:col-span-8">
                                <Input label="Project Title" placeholder="e.g. Sustainable Coffee" error={errors.title?.message} {...register('title')} />
                            </div>
                            <div className="md:col-span-4">
                                <Input label="Symbol / Ticker" placeholder="e.g. CAFE" error={errors.symbol?.message} {...register('symbol')} />
                            </div>
                            
                            <div className="md:col-span-4">
                                <Input label="Target Funding (USD)" type="number" placeholder="0.00" error={errors.target_funding?.message} {...register('target_funding')} />
                            </div>
                            <div className="md:col-span-4">
                                <Input label="Total Shares" type="number" placeholder="1000000" error={errors.total_shares?.message} {...register('total_shares')} />
                            </div>
                            <div className="md:col-span-4">
                                <Input label="Calculated Share Price" value={`$ ${sharePrice}`} readOnly isHighlighted={true} />
                            </div>

                            <div className="md:col-span-6">
                                <Input label="User Buy Limit (%)" type="number" placeholder="10" error={errors.purchase_limit?.message} {...register('purchase_limit')} />
                                <div className="mt-2 ml-1 flex items-center gap-2 text-amber-500">
                                    <Info className="size-3.5" />
                                    <span className="text-[10px] font-black uppercase tracking-wider">
                                        Each user can buy up to {maxTokensPerUser.toLocaleString()} tokens
                                    </span>
                                </div>
                            </div>

                            <div className="md:col-span-12 mt-2">
                                <Textarea label="Project Description" placeholder="Describe the business model, impact, and operations..." error={errors.description?.message} {...register('description')} />
                            </div>
                        </div>
                    </section>

                    <section className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <div className="h-[1px] flex-1 bg-border" />
                            <h2 className="text-[11px] font-black text-text-secondary uppercase tracking-[0.2em]">Project Gallery</h2>
                            <div className="h-[1px] flex-1 bg-border" />
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            {images.map((file, i) => (
                                <div key={i} className="relative aspect-square rounded-3xl overflow-hidden border border-border group">
                                    <img src={URL.createObjectURL(file)} alt="gallery" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button type="button" onClick={() => removeFile(i, 'image')} className="p-2 bg-white text-black rounded-full hover:bg-rose-500 hover:text-white transition-colors">
                                            <X className="size-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            <label className="aspect-square rounded-3xl border-2 border-dashed border-border hover:border-amber-500/50 hover:bg-amber-500/5 transition-all cursor-pointer flex flex-col items-center justify-center gap-3 group">
                                <ImageIcon className="size-6 text-text-secondary group-hover:text-amber-500" />
                                <span className="text-[10px] font-black text-text-secondary uppercase">Add Photo</span>
                                <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'image')} />
                            </label>
                        </div>
                        {errors.images && (
    <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider ml-1 mt-2 block">
        {errors.images.message}
    </span>
)}
                    </section>

                    <section className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <div className="h-[1px] flex-1 bg-border" />
                            <h2 className="text-[11px] font-black text-text-secondary uppercase tracking-[0.2em]">Technical Documents</h2>
                            <div className="h-[1px] flex-1 bg-border" />
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            {docs.map((file, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-surface border border-border rounded-2xl">
                                    <div className="flex items-center gap-4">
                                        <FileText className="size-5 text-amber-500" />
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-foreground">{file.name}</span>
                                            <span className="text-[10px] text-text-secondary uppercase">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                                        </div>
                                    </div>
                                    <button type="button" onClick={() => removeFile(i, 'doc')} className="p-2 text-text-secondary hover:text-rose-500 transition-colors">
                                        <X className="size-5" />
                                    </button>
                                </div>
                            ))}
                            <label className="w-full py-8 border-2 border-dashed border-border rounded-[2rem] flex flex-col items-center justify-center gap-3 hover:bg-surface transition-all cursor-pointer group">
                                <Upload className="size-6 text-text-secondary group-hover:text-amber-500 transition-all" />
                                <span className="text-xs font-black text-text-secondary uppercase tracking-widest">Upload Legal & Technical PDF</span>
                                <input type="file" multiple accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => handleFileChange(e, 'doc')} />
                            </label>
                        </div>
                        {errors.documents && (
    <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider ml-1 mt-2 block">
        {errors.documents.message}
    </span>
)}
                    </section>

                    <div className="pt-10 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-3 text-text-secondary">
                            <div className="size-2 rounded-full bg-amber-500 animate-pulse" />
                            <span className="text-xs font-medium italic">Pending committee review upon submission</span>
                        </div>
<ElevatedButton 
    type="submit" 
    // Usamos isPending para bloquear el botón durante la subida real
    disabled={isPending} 
    color="#FFBF00" 
    className={`w-full md:w-auto px-12 h-14 ${isPending ? 'opacity-70 cursor-not-allowed' : ''}`}
>
    <div className="flex items-center justify-center gap-3">
        <span className="font-black tracking-[0.1em] text-sm">
            {isPending ? "UPLOADING..." : "SUBMIT PROPOSAL"}
        </span>
        {/* Cambiamos el icono o añadimos una animación de carga */}
        {isPending ? (
            <div className="size-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
        ) : (
            <Send className="size-4" />
        )}
    </div>
</ElevatedButton>
                    </div>
                </form>
            </div>
        </div>
    )
}
