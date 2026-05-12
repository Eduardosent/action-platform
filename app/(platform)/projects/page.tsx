'use client'

import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import { ElevatedButton } from '@/components/platform/ui'
import Link from 'next/link'
import { ProjectCard } from '@/components/platform/projects'
import { useProjects } from '@/hooks/queries'

export default function ProjectsPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const { data: projects, isPending } = useProjects({ searchQuery: searchQuery })

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
                        Projects
                    </h1>
                    <p className="text-text-secondary text-sm lg:text-base">
                        Invest in RWA projects from El Salvador.
                    </p>
                </div>

                <Link href="/projects/proposals">
                    <ElevatedButton 
                        color='#FFBF00' 
                        className="flex items-center gap-2 px-4"
                    >
                        <Plus className="size-6 stroke-[3px]" />
                        <span className="hidden md:inline font-bold">ADD</span>
                    </ElevatedButton>
                </Link>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-surface border border-border p-4 rounded-2xl shadow-sm">
                <div className="relative w-full md:w-[400px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-secondary" />
                    <input 
                        type="text"
                        placeholder="Search projects..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-xl text-foreground text-sm focus:outline-none transition-all"
                    />
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-text-secondary bg-background rounded-lg border border-border">
                    <span className="text-foreground font-bold">{projects?.length}</span> 
                    Projects showing
                </div>
            </div>

            <div className="w-full">
                {isPending ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-[480px] bg-surface rounded-3xl border border-border" />
                        ))}
                    </div>
                ) : projects && projects?.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <ProjectCard key={project.public_key} project={project} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-40 bg-surface/10 rounded-3xl border border-border/50">
                        <h3 className="text-xl font-bold text-foreground tracking-tight">No projects available</h3>
                        <p className="text-text-secondary text-sm mt-1">There are currently no active projects.</p>
                    </div>
                )}
            </div>
        </div>
    )
}