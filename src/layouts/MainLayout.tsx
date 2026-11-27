import type { ReactNode } from 'react'
import { AudioLines, Disc3, Plus } from 'lucide-react'
import { Button } from '../components/ui/Button/Button'
import { PlaylistCard } from '../features/playlist/PlaylistCard'
import type { Playlist } from '../types/api.types'

interface MainLayoutProps {
  playlists: Playlist[]
  selected?: string
  select: (id?: string) => void
  create: () => void
  children: ReactNode
  player: ReactNode
}

export function MainLayout({ playlists, selected, select, create, children, player }: MainLayoutProps) {
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><AudioLines size={23} /></span><span>afterhours<span className="brand-period">.</span></span></div>
      <nav aria-label="Music workspace">
        <div className="side-label workspace-label">WORKSPACE</div>
        <Button className={`library-link ${selected ? '' : 'selected-card'}`} onClick={() => select()} aria-current={!selected ? 'page' : undefined}><Disc3 size={19} /> Song Library</Button>
        <div className="side-label playlist-label"><span>YOUR PLAYLISTS</span><Button className="icon-button" aria-label="Create playlist" onClick={create}><Plus size={19} /></Button></div>
        <div className="playlist-list">
          {playlists.map((playlist, index) => <PlaylistCard key={playlist.id} playlist={playlist} selected={playlist.id === selected} onSelect={() => select(playlist.id)} index={index} />)}
          <Button className="new-playlist" onClick={create}><Plus size={17} /> New playlist</Button>
        </div>
      </nav>
      <div className="sidebar-footer"><span className="footer-mark"><AudioLines size={15} /></span> Music workspace</div>
    </aside>
    <main className="main-content">{children}</main>
    {player}
  </div>
}
