import { Button } from '../../components/ui/Button/Button'

const moods = ['Energize', 'Feel good', 'Relax', 'Workout', 'Sad', 'Party', 'Focus', 'Romance', 'Sleep']

interface MoodChipsProps {
  selected: string
  onSelect: (mood: string) => void
}

export function MoodChips({ selected, onSelect }: MoodChipsProps) {
  return <div className="flex flex-wrap gap-2 max-[481px]:gap-1.5">
    {moods.map(mood => (
      <Button
        key={mood}
        className="bg-white/5 px-3.5 py-1.5 text-[.78rem]! text-[#c0b9bb] hover:bg-white/10 aria-pressed:bg-[#ff9c7528] aria-pressed:text-[#ff9c75]"
        aria-pressed={selected === mood}
        onClick={() => onSelect(selected === mood ? '' : mood)}
      >
        {mood}
      </Button>
    ))}
  </div>
}
