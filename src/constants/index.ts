// Application constants
export const APP_NAME = 'ChatUCenin'
export const UNIVERSITY_DOMAIN = '@alumnos.ucn.cl'

// Room configuration
export const ROOM_TYPES = {
  GENERAL: 'general',
  ACADEMIC: 'academic', 
  SOCIAL: 'social',
  ANONYMOUS: 'anonymous'
} as const

export const USER_ROLES = {
  MEMBER: 'member',
  MODERATOR: 'moderator',
  ADMIN: 'admin'
} as const

export const MESSAGE_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  FILE: 'file',
  SYSTEM: 'system'
} as const

// Limits and validation
export const LIMITS = {
  MAX_MESSAGE_LENGTH: 1000,
  MAX_ROOM_NAME_LENGTH: 50,
  MAX_USERNAME_LENGTH: 30,
  MAX_ROOM_DESCRIPTION_LENGTH: 200,
  MAX_PARTICIPANTS_PER_ROOM: 100,
  MESSAGE_HISTORY_LIMIT: 100
}

// Routes
export const ROUTES = {
  HOME: '/',
  CHAT: '/chat',
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  PROFILE: '/profile',
  SETTINGS: '/settings'
}

// Local storage keys
export const STORAGE_KEYS = {
  THEME: 'chatucenin-theme',
  DRAFT_MESSAGES: 'chatucenin-drafts',
  USER_PREFERENCES: 'chatucenin-preferences'
}

// Default room configuration
export const DEFAULT_ROOMS = [
  {
    name: 'General Chat',
    description: 'General discussion for all UCN students',
    room_type: ROOM_TYPES.GENERAL,
    is_private: false
  },
  {
    name: 'Academic Help',
    description: 'Get help with your studies and assignments',
    room_type: ROOM_TYPES.ACADEMIC,
    is_private: false
  },
  {
    name: 'Social Hub',
    description: 'Social conversations and community building',
    room_type: ROOM_TYPES.SOCIAL,
    is_private: false
  },
  {
    name: 'Anonymous Discussions',
    description: 'Private discussions with anonymous identities',
    room_type: ROOM_TYPES.ANONYMOUS,
    is_private: false
  }
]

// Supabase configuration
export const SUPABASE_TABLES = {
  PROFILES: 'profiles',
  ROOMS: 'rooms',
  MESSAGES: 'messages',
  ROOM_PARTICIPANTS: 'room_participants'
}

export const REALTIME_CHANNELS = {
  MESSAGES: 'messages',
  ROOMS: 'rooms',
  PRESENCE: 'presence'
}