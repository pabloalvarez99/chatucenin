import type { Database } from './database'

// Extract types from the database schema
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Inserts<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type Updates<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']

// Application specific types
export type Profile = Tables<'profiles'>
export type Room = Tables<'rooms'>
export type Message = Tables<'messages'>
export type RoomParticipant = Tables<'room_participants'>

// Extended types with relationships
export type MessageWithProfile = Message & {
  profiles: Pick<Profile, 'username' | 'full_name' | 'avatar_url' | 'is_anonymous' | 'anonymous_username'>
}

export type RoomWithParticipants = Room & {
  room_participants: (RoomParticipant & {
    profiles: Pick<Profile, 'username' | 'full_name' | 'avatar_url' | 'is_online'>
  })[]
}

export type MessageWithReply = MessageWithProfile & {
  reply_to?: MessageWithProfile
}

// UI state types
export interface ChatState {
  currentRoom: Room | null
  messages: MessageWithProfile[]
  isLoading: boolean
  error: string | null
  isConnected: boolean
}

export interface AuthState {
  user: Profile | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Room types
export type RoomType = 'general' | 'academic' | 'social' | 'anonymous'
export type UserRole = 'member' | 'moderator' | 'admin'
export type MessageType = 'text' | 'image' | 'file' | 'system'

// Component props
export interface ChatBubbleProps {
  message: MessageWithProfile
  isOwnMessage: boolean
  showAvatar?: boolean
  onReply?: (message: MessageWithProfile) => void
}

export interface RoomListItemProps {
  room: Room
  isActive: boolean
  participantCount: number
  lastMessage?: Pick<Message, 'content' | 'created_at'>
  onClick: () => void
}

// Form types
export interface SendMessageForm {
  content: string
  replyToId?: string
}

export interface CreateRoomForm {
  name: string
  description?: string
  isPrivate: boolean
  roomType: RoomType
  maxParticipants?: number
}

export interface ProfileUpdateForm {
  username?: string
  fullName?: string
  isAnonymous: boolean
}

// Error types
export interface AppError {
  message: string
  code?: string
  details?: any
}

// Real-time event types
export type RealtimeEventType = 'INSERT' | 'UPDATE' | 'DELETE'

export interface RealtimeEvent<T = any> {
  eventType: RealtimeEventType
  new?: T
  old?: T
  table: string
}

// Constants
export const UNIVERSITY_EMAIL_DOMAIN = '@alumnos.ucn.cl'
export const MAX_MESSAGE_LENGTH = 1000
export const MAX_ROOM_NAME_LENGTH = 50
export const MAX_USERNAME_LENGTH = 30