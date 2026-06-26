import React from 'react'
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
  await requireAuth()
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
          {children}
        </main>
      </SidebarInset>
      
    </SidebarProvider>
  )
}

export default DashboardLayout
