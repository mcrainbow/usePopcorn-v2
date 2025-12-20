export type Comment = {
  id: number
  user_uid: string
  movie_id: number
  parent_id: number | null
  text: string
  created_at: string
  updated_at: string
  is_deleted: boolean
  edited: boolean
  user: {
    avatar_url: string
    display_name: string
    email: string
    id: string
  }
}
