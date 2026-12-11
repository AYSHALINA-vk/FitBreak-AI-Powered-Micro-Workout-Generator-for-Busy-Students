import { useEffect, useState } from 'react'
import { ArrowLeft, ChevronDown, LoaderCircle, X } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Chip from '../components/Chip.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'

const options = [
  { key: 'time', label: 'How much time?', choices: ['5 min', '10 min', '15 min'] },
  { key: 'goal', label: 'Your goal', choices: ['Boost energy', 'Stay active', 'Flexibility', 'Build strength'] },
  { key: 'environment', label: 'Where are you?', choices: ['Study desk', 'Hostel room', 'At home', 'Gym'] },
  { key: 'level', label: 'Experience', choices: ['Beginner', 'Intermediate', 'Advanced'] },
  { key: 'equipmentAvailability', label: 'Equipment', choices: ['None', 'Available'] },
  { key: 'intensity', label: 'Intensity', choices: ['Low', 'Medium', 'High'] },
]

const roomTools = ['Chair', 'Desk', 'Wall', 'Water bottle', 'Backpack', 'Towel', 'Stairs', 'Yoga mat']
const gymTools = ['Dumbbells', 'Kettlebell', 'Barbell', 'Weight plates', 'Bench', 'Resistance band', 'Pull-up bar', 'Cable machine', 'Smith machine', 'Squat rack', 'Leg press machine', 'Medicine ball', 'Exercise ball', 'Foam roller', 'Jump rope', 'Ab wheel', 'Suspension trainer', 'Plyo box', 'Treadmill', 'Stationary bike', 'Rowing machine']
const toolKey = (value) => value.trim().toLowerCase() === 'table' ? 'desk' : value.trim().toLowerCase()

function Brand() {
  return <span className="text-lg font-bold tracking-tight text-text">Break<span className="text-lime">Fit</span></span>
}

export default function PersonalisationScreen({ onBack, onGenerate, onPreferencesChange, isGenerating, generationError, preferences }) {
  const [customTools, setCustomTools] = useState([])
  const [removingTools, setRemovingTools] = useState([])
  const [toolInput, setToolInput] = useState('')
  const [toolError, setToolError] = useState('')
  const [gymOpen, setGymOpen] = useState(preferences.environment === 'Gym')
  const prefersReducedMotion = useReducedMotion()
  const selectedTools = Array.isArray(preferences.equipment) ? preferences.equipment : []
  const updateTools = (nextTools) => onPreferencesChange((current) => ({ ...current, equipment: nextTools }))

  useEffect(() => {
    if (preferences.environment === 'Gym') setGymOpen(true)
  }, [preferences.environment])

  const toggleTool = (tool) => {
    if (selectedTools.some((item) => toolKey(item) === toolKey(tool))) {
      updateTools(selectedTools.filter((item) => toolKey(item) !== toolKey(tool)))
      setCustomTools((current) => current.filter((item) => toolKey(item) !== toolKey(tool)))
      setToolError('')
      return
    }
    if (selectedTools.length >= 15) {
      setToolError('You can select up to 15 tools.')
      return
    }
    updateTools([...selectedTools, tool])
    setToolError('')
  }

  const removeCustomTool = (tool) => {
    if (removingTools.includes(tool)) return
    onPreferencesChange((current) => ({
      ...current,
      equipment: current.equipment.filter((item) => toolKey(item) !== toolKey(tool)),
    }))
    const finishRemoval = () => {
      setCustomTools((current) => current.filter((item) => toolKey(item) !== toolKey(tool)))
      setRemovingTools((current) => current.filter((item) => item !== tool))
    }
    if (prefersReducedMotion) return finishRemoval()
    setRemovingTools((current) => [...current, tool])
    window.setTimeout(finishRemoval, 150)
  }

  const clearAllTools = () => {
    updateTools([])
    setToolInput('')
    setToolError('')
    if (customTools.length === 0) return
    if (prefersReducedMotion) {
      setCustomTools([])
      setRemovingTools([])
    } else {
      setRemovingTools(customTools)
      window.setTimeout(() => {
        setCustomTools([])
        setRemovingTools([])
      }, 150)
    }
  }

  const addCustomTool = () => {
    const value = toolInput.trim()
    if (!value) return setToolError('Enter a tool name.')
    if (value.length > 30) return setToolError('Tool names must be 30 characters or fewer.')
    if (!/^[\p{L}\p{N} -]+$/u.test(value)) return setToolError('Use letters, numbers, spaces, and hyphens only.')
    if (selectedTools.some((tool) => toolKey(tool) === toolKey(value))) return setToolError('Tool already added.')
    if (selectedTools.length >= 15) return setToolError('You can select up to 15 tools.')
    updateTools([...selectedTools, value])
    setCustomTools((current) => [...current, value])
    setToolInput('')
    setToolError('')
  }

  const updatePreference = (key, choice) => {
    onPreferencesChange((current) => ({
      ...current,
      [key]: choice,
      ...(key === 'equipmentAvailability' && choice === 'None' ? { equipment: [] } : {}),
    }))
    if (key === 'equipmentAvailability' && choice === 'None') {
      setCustomTools([])
      setToolInput('')
      setToolError('')
    }
  }

  const selectCommonGymBasics = () => {
    updateTools(['Dumbbells', 'Bench', 'Resistance band', 'Cable machine'])
    setToolError('')
  }

  const renderToolChips = (tools) => tools.map((tool) => (
    <Chip className={`text-lg ${selectedTools.some((item) => toolKey(item) === toolKey(tool)) ? 'animate-pop' : ''}`} key={tool} onClick={() => toggleTool(tool)} selected={selectedTools.some((item) => toolKey(item) === toolKey(tool))}>{tool}</Chip>
  ))

  return (
    <main className="min-h-svh bg-bg px-5 pb-28 sm:px-8 sm:pb-12">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between py-6">
        <Brand />
        <Button className="min-h-12 px-4 text-xs" onClick={onBack} variant="ghost"><ArrowLeft aria-hidden="true" size={15} /> Back</Button>
      </header>

      <section className="mx-auto max-w-5xl pt-7 sm:pt-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">Personalisation</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-text sm:text-5xl">Make this break yours.</h1>
        <p className="mt-4 max-w-xl text-lg leading-7 text-muted">Choose what works for today. BreakFit will shape a clear movement routine around your time, goal, and space.</p>

        <Card className="mt-8 p-5 sm:mt-10 sm:p-8">
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {options.map(({ key, label, choices }) => (
              key === 'equipmentAvailability' ? (
                <div className="min-w-0 sm:col-span-2" key={key}>
                  <fieldset className="min-w-0" disabled={isGenerating}>
                    <legend className="mb-3 text-lg font-semibold text-text">{label}</legend>
                    <div className="flex flex-wrap gap-2">
                      {choices.map((choice) => <Chip className={preferences[key] === choice ? 'animate-pop' : ''} key={choice} onClick={() => updatePreference(key, choice)} selected={preferences[key] === choice}>{choice}</Chip>)}
                    </div>
                  </fieldset>
                  {preferences.equipmentAvailability === 'Available' && (
                    <Card className="animate-slide-down mt-4 p-5" aria-labelledby="nearby-tools-title">
                      <h2 id="nearby-tools-title" className="text-lg font-semibold text-text">What do you have nearby?</h2>
                      <div className="mt-4">
                        <h3 className="mb-2 text-lg font-medium text-muted">Around the room</h3>
                        <div className="flex flex-wrap gap-2">{renderToolChips(roomTools)}</div>
                      </div>
                      <div className="mt-4">
                        <h3 className="mb-1 text-lg font-medium text-muted">Gym equipment</h3>
                        <button aria-controls="gym-tool-options" aria-expanded={gymOpen} className="flex min-h-11 items-center gap-2 rounded-full text-lg font-medium text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-lime" onClick={() => setGymOpen((open) => !open)} type="button">
                          {gymOpen ? 'Hide gym equipment' : 'Show gym equipment'}
                          <ChevronDown aria-hidden="true" className={gymOpen ? 'rotate-180 transition-transform' : 'transition-transform'} size={18} />
                        </button>
                        <div id="gym-tool-options" className="mt-2" hidden={!gymOpen}>
                          <div className="flex flex-wrap gap-2">{renderToolChips(gymTools)}</div>
                        </div>
                      </div>
                      {preferences.environment === 'Gym' && selectedTools.length === 0 && (
                        <Button className="mt-4 min-h-12" disabled={isGenerating} onClick={selectCommonGymBasics} variant="secondary">Use common gym basics</Button>
                      )}
                      <form className="mt-4 flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); addCustomTool() }}>
                        <label className="sr-only" htmlFor="custom-tool">Add another tool</label>
                        <input id="custom-tool" className="min-h-12 min-w-[12rem] flex-1 rounded-full border border-border bg-bg px-4 text-lg text-text placeholder:text-muted" maxLength={30} onChange={(event) => setToolInput(event.target.value)} placeholder="Add another tool" value={toolInput} />
                        <Button className="min-h-12" disabled={isGenerating} type="submit">Add</Button>
                      </form>
                      {customTools.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{customTools.map((tool) => (
                        <span key={tool} className={`inline-flex min-h-12 items-center gap-1 rounded-full border border-lime/40 bg-lime/10 pl-4 text-lg text-lime ${removingTools.includes(tool) ? 'animate-fade-out-fast' : 'animate-pop'}`}>
                          {tool}<button aria-label={`Remove ${tool}`} className="grid size-11 place-items-center rounded-full focus-visible:outline-3 focus-visible:outline-lime" disabled={isGenerating || removingTools.includes(tool)} onClick={() => removeCustomTool(tool)} type="button"><X aria-hidden="true" size={16} /></button>
                        </span>
                      ))}</div>}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <p key={selectedTools.length} className="animate-pop text-lg text-muted">{selectedTools.length} of 15 tools selected</p>
                        <Button className="min-h-11 px-4" disabled={isGenerating || selectedTools.length === 0} onClick={clearAllTools} variant="secondary">Clear all</Button>
                      </div>
                      {selectedTools.length === 0 && <p className="mt-2 text-lg text-muted">No tools picked, so we'll use a stable chair or desk.</p>}
                      <p aria-live="polite" className="mt-2 min-h-6 text-lg text-warn">{toolError}</p>
                    </Card>
                  )}
                </div>
              ) : (
                <fieldset className="min-w-0" disabled={isGenerating} key={key}>
                  <legend className="mb-3 text-lg font-semibold text-text">{label}</legend>
                  <div className="flex flex-wrap gap-2">
                    {choices.map((choice) => <Chip className={preferences[key] === choice ? 'animate-pop' : ''} key={choice} onClick={() => updatePreference(key, choice)} selected={preferences[key] === choice}>{choice}</Chip>)}
                  </div>
                </fieldset>
              )
            ))}
          </div>
        </Card>
        <p className="mt-5 text-lg leading-7 text-muted">Pick the tools you have nearby. Your workout will only use those.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button className="min-h-13" disabled={isGenerating} onClick={onGenerate}>
            {isGenerating ? <><LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" size={20} />Generating...</> : 'Generate workout'}
          </Button>
          <span className="text-base text-muted">{isGenerating ? 'Checking timing and movement instructions.' : 'A personalized movement plan is prepared for your chosen time and space.'}</span>
        </div>
        {isGenerating && (
          <section aria-label="Building your break" className="mt-7 space-y-4" role="status">
            <p className="flex items-center gap-2 text-lg font-semibold text-text">
              Building your break
              <span aria-hidden="true" className="loading-dots"><i /><i /><i /></span>
            </p>
            <div aria-hidden="true" className="grid gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }, (_, skeletonIndex) => (
                <Card className="skeleton-card space-y-4 p-5" key={`routine-skeleton-${skeletonIndex}`}>
                  <div className="skeleton-block h-5 w-2/3 rounded-full" />
                  <div className="skeleton-block h-3 w-full rounded-full" />
                  <div className="skeleton-block h-3 w-4/5 rounded-full" />
                </Card>
              ))}
            </div>
          </section>
        )}
        {generationError && <p className="mt-4 text-lg leading-7 text-warn" role="status">{generationError}</p>}
      </section>
    </main>
  )
}
