import Link from 'next/link';
import { ElevatedButton } from '@/components/platform/ui';

interface UserInvestmentsProps {
  totalProjects: number;
  totalRwaTokens: number;
  totalRwaValue: number;
  totalProfits: number;
  showBalance: boolean;
}

export const UserInvestments = ({
  totalProjects,
  totalRwaTokens,
  totalRwaValue,
  totalProfits,
  showBalance
}: UserInvestmentsProps) => {
  return (
    <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-4 mt-6">
      <div className="flex flex-col gap-1">
        {/* Row 1: Title and Projects Tag */}
        <div className="flex items-center gap-3 mb-1">
          <span className="text-text-secondary text-sm lg:text-base">RWA Investments</span>
          <span className="px-2 py-0.5 bg-surface border border-border rounded-lg text-[10px] font-bold text-text-secondary">
            {totalProjects} {totalProjects === 1 ? 'Project' : 'Projects'}
          </span>
        </div>

        {/* Row 2: Principal Data (Tokens) */}
        <div className="text-2xl font-bold text-foreground flex flex-row gap-2 items-center">
          {showBalance ? (
            <span>{totalRwaTokens.toLocaleString()} Tokens</span>
          ) : (
            <span>••••••</span>
          )}
          <div className="text-sm lg:text-base font-medium text-text-secondary">
            {showBalance ? (
              <span>≈ ${totalRwaValue.toLocaleString()} USD</span>
            ) : (
              <span>••••••</span>
            )}
          </div>
        </div>

        {/* Row 3: Secondary Info (Profits) */}
        <div className="flex items-center justify-between w-full gap-4">
          <div className="flex items-center gap-3">
            {showBalance && (
              <div className="text-sm lg:text-base font-bold text-[#22C55E]">
                Profits: +${totalProfits.toLocaleString()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <Link href="/portfolio/investors" className="block w-fit xl:w-[300px]">
        <ElevatedButton color="#FFBF00" className="xl:w-full">
          GO TO MY RWA
        </ElevatedButton>
      </Link>
    </div>
  );
};