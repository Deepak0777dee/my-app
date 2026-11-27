import type { ReactNode } from 'react'
import { Compass, Heart, Home, ListMusic, Plus, Search } from 'lucide-react'
import { Button } from '../components/ui/Button/Button'
import { PlaylistCard, playlistArtwork, playlistButton, playlistText } from '../features/playlist/PlaylistCard'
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
  return <div className="grid min-h-dvh grid-cols-[218px_minmax(0,1fr)_250px] grid-rows-[1fr_auto] items-start gap-2 p-[8px_8px_102px] [@media(max-width:1100px)]:grid-cols-[196px_minmax(0,1fr)_200px] [@media(max-width:900px)]:grid-cols-[176px_minmax(0,1fr)] [@media(max-width:600px)]:block [@media(max-width:600px)]:p-[6px_6px_100px]">
    <aside className="sticky top-2 row-[1] flex h-[calc(100dvh-108px)] flex-col overflow-x-hidden overflow-y-auto rounded-[15px] border border-white/[0.08] bg-[#131315] px-3 py-[17px] backdrop-blur-[20px] max-[601px]:static max-[601px]:mb-[7px] max-[601px]:h-auto max-[601px]:overflow-visible max-[601px]:p-2.5 max-[481px]:border-r-0">
      <div className="mb-2 flex items-center gap-2.5 px-2 text-[1.3rem] font-extrabold tracking-[-.04em] max-[481px]:text-[1.1rem]"><span className="grid size-9 place-items-center rounded-xl bg-[#ff9c75] text-white max-[481px]:size-[30px]"><ListMusic size={22} /></span><span>afterhours<span className="text-[#ff9c75]">.</span></span></div>
      <nav className="mt-6 mb-3.5 flex flex-col gap-0.5 max-[601px]:my-1.5 max-[601px]:flex-row max-[601px]:gap-1" aria-label="Main navigation">
        {navigation.map(({ id, label, Icon }) => <Button key={id} className="w-full justify-start! gap-3! rounded-lg! px-3 py-2.5 text-[.95rem]! font-medium! text-[#c0b9bb] hover:bg-white/5 hover:text-[#f7f4f3] aria-[current=page]:bg-white/[0.08] aria-[current=page]:font-semibold! aria-[current=page]:text-[#f7f4f3] max-[601px]:w-auto max-[601px]:px-2.5 max-[601px]:py-[7px] max-[601px]:text-[.83rem]! max-[481px]:gap-2!" aria-current={view === id && !selected ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={19} /> {label}</Button>)}
      </nav>
      <section className="mt-7 flex min-h-0 flex-1 flex-col max-[601px]:block max-[601px]:pt-2" aria-labelledby="library-title">
        <div className="mb-[9px] flex items-center justify-between px-2"><h2 id="library-title" className="flex items-center gap-2 text-[.85rem] font-bold text-[#c0b9bb]"><ListMusic size={15} /> Your Library</h2></div>
        <div className="flex flex-1 flex-col gap-0.5 overflow-y-auto max-[601px]:flex-row max-[601px]:flex-wrap max-[601px]:gap-1">
          <Button className={playlistButton} aria-current={view === 'liked' && !selected ? 'page' : undefined} onClick={() => navigate('liked')}>
            <span className={`${playlistArtwork} bg-[linear-gradient(135deg,#e84393,#a855f7)] text-white!`}><Heart size={16} fill="currentColor" /></span>
            <span className={playlistText}><strong>Liked Songs</strong><small>{likedCount} {likedCount === 1 ? 'song' : 'songs'}</small></span>
          </Button>
          {playlists.map((playlist, index) => <PlaylistCard key={playlist.id} playlist={playlist} selected={playlist.id === selected} onSelect={() => select(playlist.id)} index={index} />)}
        </div>
      </section>
      <Button className="mx-2 mt-3 w-[calc(100%-16px)] flex-none gap-2.5! rounded-lg! border border-dashed border-white/10 p-2.5 text-[.88rem]! text-[#c0b9bb] hover:border-[#ff9c75] hover:bg-[#ff9c7528] hover:text-[#f7f4f3] max-[601px]:mt-1.5 max-[601px]:min-h-[34px] max-[601px]:self-start max-[601px]:py-1" onClick={create}><Plus size={18} /> New playlist</Button>
    </aside>
    <main className="row-[1] w-full min-w-0 pb-4 [@media(max-width:600px)]:pb-0">{children}</main>
    <aside className="sticky top-2 row-[1] h-[calc(100dvh-108px)] overflow-y-auto rounded-[15px] border border-white/[0.08] bg-[#131315] px-4 pt-6 pb-5 backdrop-blur-[20px] max-[901px]:hidden">{rightSidebar}</aside>
    {player}
  </div>
}
