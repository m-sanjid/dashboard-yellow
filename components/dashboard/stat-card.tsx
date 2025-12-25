import React from 'react'
import { Card, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge';
import { ArrowRight } from 'lucide-react';

export const StatCard = ({ title, value, icon, description, badge }: { title: string; value: string; icon: React.ReactNode; description: string, badge: string }) => {
  return (
    <div className='p-1 group border rounded-[16px] bg-neutral-50 hover:translate-y-[-4px] transition-all duration-300'>
      <Card className='rounded-[12px]'>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className='flex items-center size-12 border rounded-lg border-primary/20 bg-accent justify-center'>
            {icon}
          </div>
        </CardHeader>

      </Card>
      <div className='p-4 flex items-center justify-between relative overflow-hidden'>
        <div>
          <div className="text-2xl font-bold">{value}</div>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <Badge variant="default" className='bg-primary/20 border border-primary'>{badge}</Badge>
        <ArrowRight className='text-white p-1 bg-primary rounded-full -rotate-45 absolute right-0 blur-sm group-hover:blur-none bottom-0 translate-x-20 group-hover:translate-x-0 transition-all duration-300' />
      </div>
    </div>
  )
}
