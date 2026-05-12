import Image from 'next/image'
import { Project } from '@/types/platform'
import { R2_URL } from '@/config'
import { ElevatedButton } from '../ui';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  // Calculate funding progress percentage
  const progress = (project.tokens_sold / project.total_shares) * 100;
  
  return (
    <div className="group bg-surface border border-border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image with Status Badge */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image 
          src={project.image_urls?.[0] ? R2_URL + project.image_urls[0] : '/placeholder-project.jpg'} 
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-4 left-4">
          <div className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-md border border-border text-[10px] font-bold uppercase tracking-widest text-foreground shadow-lg">
            {project.status}
          </div>
        </div>
        <div className="absolute top-4 right-4">
           <div className="px-3 py-1 rounded-full bg-amber-500 text-white text-[10px] font-black shadow-lg">
            {project.symbol}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col gap-4 flex-grow">
        <div className="flex flex-col gap-2">
          {/* Title: Fixed min-height ensures alignment across the grid */}
          <h3 className="flex text-xl font-bold text-foreground leading-tight group-hover:text-amber-500 transition-colors line-clamp-2 h-[3.5rem]">
            {project.title}
          </h3>
          {/* Description: Tighter line height as requested */}
          <p className="text-text-secondary text-sm line-clamp-2 leading-snug">
            {project.description}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 py-2">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Price per share</span>
            <span className="text-foreground font-bold flex items-center gap-1">
              <span className="text-amber-500">$</span>{project.share_price}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Target</span>
            <span className="text-foreground font-bold">${Number(project.target_funding).toLocaleString()}</span>
          </div>
        </div>

        {/* Funding Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <span className="text-xs font-bold text-foreground">{progress.toFixed(1)}% Funded</span>
            <span className="text-[10px] text-text-secondary font-medium">
              {project.tokens_sold} / {project.total_shares} Shares
            </span>
          </div>
          <div className="h-3 w-full bg-background border border-border rounded-full overflow-hidden p-[2px]">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
              style={{ width: `${Math.max(progress, 2)}%` }}
            />
          </div>
        </div>

        {/* Investment Action */}
        <div className="mt-2">
          <Link href={`/projects/${project.id}`}>
            <ElevatedButton 
              color="#FFBF00" 
              className="w-full py-3 text-sm font-black uppercase tracking-widest"
            >
              Invest Now
            </ElevatedButton>
          </Link>
        </div>
      </div>
    </div>
  );
};