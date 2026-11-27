import { Button } from '../../components/ui/Button/Button'

const moods = ['Energize', 'Feel good', 'Relax', 'Workout', 'Sad', 'Party', 'Focus', 'Romance', 'Sleep']

interface MoodChipsProps {
  selected: string
  onSelect: (mood: string) => void
}

export function MoodChips({ selected, onSelect }: MoodChipsProps) {
  return <div className="mood-chips">
    {moods.map(mood => (
      <Button
        key={mood}
        className={`mood-chip ${selected === mood ? 'mood-active' : ''}`}
        onClick={() => onSelect(selected === mood ? '' : mood)}
      >
        {mood}
      </Button>
    ))}
  </div>
}

