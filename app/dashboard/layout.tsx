import React from 'react'
import { Suspense } from "react";
import { SidebarProvider, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar'
import {AppSidebar} from '@/components/app-sidebar'
import { Separator } from '@/components/ui/separator'
import App from 'next/app'
import { requireAuth } from '@/module/auth/utils/auth-utils'

const DashboardLayout = async ({
    children
}:{
    children: React.ReactNode
}) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className='flex items-center h-16 shrink-0 px-4 border-b gap-2'>
        <SidebarTrigger className = "-ml-1"/>
        <Separator orientation='vertical' className='mx-2 h-4' />
        <h1 className='text-xl font-semibold text-foreground'>Dashboard</h1>
        </header>
        <main className='flex-1  overflow-auto p-4 md:p-6'>
          <Suspense fallback={<DashboardContentSkeleton />}>
            <AuthGate>{children}</AuthGate>
          </Suspense>
        </main>
      </SidebarInset>
      
    </SidebarProvider>
  )
}

const AuthGate = async ({ children }: { children: React.ReactNode }) => {
  await requireAuth()
  return <>{children}</>
}

const DashboardContentSkeleton = () => (
  <div className='space-y-4 animate-pulse'>
    <div className='h-8 w-1/3 bg-muted rounded' />
    <div className='h-40 w-full bg-muted rounded' />
  </div>
)

export default DashboardLayout
