'use client'

import { Hash, Lock, Users, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Room } from '@/types'

interface SidebarProps {
  className?: string
  rooms: Room[]
  activeRoomId?: string
  onRoomSelect: (roomId: string) => void
  onCreateRoom?: () => void
}

export function Sidebar({ 
  className, 
  rooms, 
  activeRoomId, 
  onRoomSelect,
  onCreateRoom 
}: SidebarProps) {
  const getRoomIcon = (room: Room) => {
    if (room.is_private) return <Lock className="h-4 w-4" />
    if (room.room_type === 'anonymous') return <Users className="h-4 w-4" />
    return <Hash className="h-4 w-4" />
  }

  const getRoomTypeColor = (room: Room) => {
    switch (room.room_type) {
      case 'academic':
        return 'text-blue-600 dark:text-blue-400'
      case 'social':
        return 'text-green-600 dark:text-green-400'
      case 'anonymous':
        return 'text-purple-600 dark:text-purple-400'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <aside className={cn(
      "w-64 bg-chat-sidebar border-r border-border flex flex-col",
      className
    )}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-chat-sidebar-foreground">Rooms</h2>
          {onCreateRoom && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onCreateRoom}
              className="h-8 w-8"
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto chat-scroll">
        <div className="p-2 space-y-1">
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => onRoomSelect(room.id)}
              className={cn(
                "w-full text-left p-3 rounded-md transition-colors",
                "hover:bg-background/50",
                activeRoomId === room.id
                  ? "bg-background shadow-sm"
                  : "hover:bg-background/30"
              )}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={getRoomTypeColor(room)}>
                  {getRoomIcon(room)}
                </span>
                <span className="font-medium text-sm truncate text-chat-sidebar-foreground">
                  {room.name}
                </span>
              </div>
              
              {room.description && (
                <p className="text-xs text-muted-foreground truncate">
                  {room.description}
                </p>
              )}
              
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground capitalize">
                  {room.room_type}
                </span>
                {room.is_private && (
                  <span className="text-xs text-muted-foreground">• Private</span>
                )}
              </div>
            </button>
          ))}
        </div>

        {rooms.length === 0 && (
          <div className="p-4 text-center text-muted-foreground">
            <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No rooms available</p>
            {onCreateRoom && (
              <Button
                variant="outline"
                size="sm"
                onClick={onCreateRoom}
                className="mt-2"
              >
                Create your first room
              </Button>
            )}
          </div>
        )}
      </div>
    </aside>
  )
}