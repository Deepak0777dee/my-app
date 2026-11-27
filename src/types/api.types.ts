export interface Song {
  id: string
  title: string
  artist: string
  genre: string
  duration: number
  cover?: string
}
export interface Playlist {
  id: string
  name: string
  songIds: string[]
  cover?: string
}
