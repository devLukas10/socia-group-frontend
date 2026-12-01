"use client";
import { DashboardHeader } from '@/components/header/DashboardHeader';
import { SideBar } from '@/components/navbar/SideBar'
import React from 'react'

export default function layout({children}: {children?: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 flex transition-colors duration-300 font-sans pb-20 lg:pb-0">
      <SideBar />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader />
        {children}
      </div>
      
    </div>
  )
}
