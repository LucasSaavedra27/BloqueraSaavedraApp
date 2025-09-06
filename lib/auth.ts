import { createClient } from '@/lib/supabase-client'
import { User } from '@supabase/supabase-js'

export class AuthService {
  private supabase = createClient()

  async signIn(email: string, password: string) {
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        throw new Error(error.message)
      }

      return { user: data.user, error: null }
    } catch (error) {
      return { user: null, error: error instanceof Error ? error.message : 'Error desconocido' }
    }
  }

  async signOut() {
    try {
      const { error } = await this.supabase.auth.signOut()
      if (error) {
        throw new Error(error.message)
      }
      return { error: null }
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error desconocido' }
    }
  }

  async getUser(): Promise<User | null> {
    try {
      const { data: { user }, error } = await this.supabase.auth.getUser()
      if (error) {
        throw new Error(error.message)
      }
      return user // Asegurarse de que el ID se maneje automáticamente si es necesario
    } catch (error) {
      console.error('Error getting user:', error)
      return null
    }
  }

  async getCurrentSession() {
    try {
      const { data: { session }, error } = await this.supabase.auth.getSession()
      if (error) {
        throw new Error(error.message)
      }
      return session
    } catch (error) {
      console.error('Error getting session:', error)
      return null
    }
  }

  onAuthStateChange(callback: (user: User | null) => void) {
    return this.supabase.auth.onAuthStateChange((_event, session) => {
      callback(session?.user ?? null)
    })
  }
}

export const authService = new AuthService()
