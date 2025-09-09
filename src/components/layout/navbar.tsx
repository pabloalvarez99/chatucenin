'use client'

import { MessageCircle, Settings, LogOut, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavbarProps {
  className?: string
  isAuthenticated?: boolean
  user?: {
    username?: string | null
    full_name?: string | null
    is_anonymous?: boolean
    anonymous_username?: string | null
  } | null
  onSettingsClick?: () => void
  onLogoutClick?: () => void
}

export function Navbar({ 
  className, 
  isAuthenticated = false, 
  user,
  onSettingsClick,
  onLogoutClick 
}: NavbarProps) {
  const displayName = user?.is_anonymous 
    ? user.anonymous_username || 'Anonymous'
    : user?.full_name || user?.username || 'User'

  return (
    <nav className={cn(
      "flex items-center justify-between p-4 bg-background border-b border-border",
      className
    )}>
      <div className="flex items-center gap-2">
        <MessageCircle className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-semibold">ChatUCenin</h1>
      </div>

      {isAuthenticated && user && (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">{displayName}</span>
            {user.is_anonymous && (
              <span className="text-xs text-muted-foreground">(Anonymous)</span>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onSettingsClick}
            className="h-8 w-8"
          >
            <Settings className="h-4 w-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onLogoutClick}
            className="h-8 w-8"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      )}
    </nav>
  )
}