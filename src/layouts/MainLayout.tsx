import type { ReactNode } from 'react'
import { Compass, Heart, Home, ListMusic, Plus, Search } from 'lucide-react'
import { Button } from '../components/ui/Button/Button'
import { PlaylistCard } from '../features/playlist/PlaylistCard'
import type { Playlist } from '../types/api.types'
import type { WorkspaceView } from '../types/navigation'

const navigation = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'search', label: 'Search', Icon: Search },
  { id: 'explore', label: 'Explore', Icon: Compass },
] as const

interface MainLayoutProps {
  playlists: Playlist[]
  selected?: string
  select: (id: string) => void
  view: WorkspaceView
  navigate: (view: WorkspaceView) => void
  likedCount: number
  create: () => void
  children: ReactNode
  player: ReactNode
  rightSidebar: ReactNode
}

export function MainLayout({ playlists, selected, select, view, navigate, likedCount, create, children, player, rightSidebar }: MainLayoutProps) {
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><ListMusic size={22} /></span><span>afterhours<span className="brand-period">.</span></span></div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ id, label, Icon }) => <Button key={id} className={`nav-link ${view === id && !selected ? 'nav-active' : ''}`} aria-current={view === id && !selected ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={19} /> {label}</Button>)}
      </nav>
      <section className="library-section" aria-labelledby="library-title">
        <div className="library-header"><h2 id="library-title" className="library-title"><ListMusic size={15} /> Your Library</h2></div>
        <div className="playlist-list">
          <Button className={`playlist-card-item ${view === 'liked' && !selected ? 'playlist-active' : ''}`} aria-current={view === 'liked' && !selected ? 'page' : undefined} onClick={() => navigate('liked')}>
            <span className="playlist-art liked-art"><Heart size={16} fill="currentColor" /></span>
            <span className="playlist-info"><strong>Liked Songs</strong><small>{likedCount} {likedCount === 1 ? 'song' : 'songs'}</small></span>
          </Button>
          {playlists.map((playlist, index) => <PlaylistCard key={playlist.id} playlist={playlist} selected={playlist.id === selected} onSelect={() => select(playlist.id)} index={index} />)}
        </div>
      </section>
      <Button className="new-playlist-btn" onClick={create}><Plus size={18} /> New playlist</Button>
    </aside>
    <main className="main-content">{children}</main>
    <aside className="right-sidebar">{rightSidebar}</aside>
    {player}
  </div>
}
