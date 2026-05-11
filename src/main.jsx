import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const formats = [
  {
    id: 'virtual',
    label: 'Virtual',
    icon: '💻',
    description: 'Best for Teams, Zoom, and remote classrooms.',
    guidance: 'Use written prompts before discussion, invite camera-optional participation, and call on participants with enough pause time for reflection.',
  },
  {
    id: 'in-person',
    label: 'In-Person',
    icon: '🏢',
    description: 'Best for conference rooms, workshops, and live class demonstrations.',
    guidance: 'Begin with silent writing, then use a visible speaking order so quieter participants are not forced to compete for airtime.',
  },
  {
    id: 'hybrid',
    label: 'Hybrid',
    icon: '🌐',
    description: 'Best when some members are together and others are remote.',
    guidance: 'Invite remote members early, keep one shared written space, and avoid side conversations that exclude virtual participants.',
  },
  {
    id: 'async',
    label: 'Asynchronous',
    icon: '🕘',
    description: 'Best for time zones, language processing, and flexible contribution.',
    guidance: 'Collect written input first, synthesize themes, then use live time only for clarification, decision-making, and relationship repair.',
  },
]

const protocolSteps = [
  ['Prepare', 'Send the decision question ahead of time so people can process, translate, or gather context before speaking.'],
  ['Reflect', 'Start with silent reflection to reduce pressure on people who do not think best in fast verbal exchanges.'],
  ['Share', 'Use a round-robin so each person contributes before debate begins. The goal is voice before persuasion.'],
  ['Clarify', 'Ask questions for understanding before disagreement, correction, or decision pressure begins.'],
  ['Debrief', 'Capture what was heard, what may still be missing, and one communication adjustment for next time.'],
]

const starterPrompts = [
  'What perspective do I want the team to consider?',
  'What concern might not be obvious to others?',
  'What support, context, or clarification do I need?',
  'What decision or next step do I recommend?',
]

function App() {
  const [formatId, setFormatId] = useState('hybrid')
  const [meetingTitle, setMeetingTitle] = useState('Equal Voice Team Check-In')
  const [decisionPrompt, setDecisionPrompt] = useState('What does the team need to hear before we make this decision?')
  const [minutes, setMinutes] = useState(3)
  const [secondsRemaining, setSecondsRemaining] = useState(180)
  const [timerRunning, setTimerRunning] = useState(false)
  const [participantName, setParticipantName] = useState('')
  const [participantRole, setParticipantRole] = useState('')
  const [activePrompt, setActivePrompt] = useState(starterPrompts[0])
  const [responseText, setResponseText] = useState('')
  const [responses, setResponses] = useState([
    {
      id: 'sample-1',
      name: 'Sample: Sofia',
      role: 'Remote analyst',
      prompt: 'What concern might not be obvious to others?',
      text: 'I am concerned that remote team members may miss informal context that happens before or after the meeting.',
      timestamp: 'Demo response',
    },
    {
      id: 'sample-2',
      name: 'Sample: Marcus',
      role: 'Project lead',
      prompt: 'What decision or next step do I recommend?',
      text: 'I recommend we collect written input before finalizing the timeline so we do not only rely on the quickest speakers.',
      timestamp: 'Demo response',
    },
  ])
  const [debrief, setDebrief] = useState({ heard: '', missing: '', next: '' })

  const selectedFormat = useMemo(() => formats.find((format) => format.id === formatId) || formats[0], [formatId])
  const timerDisplay = `${Math.floor(secondsRemaining / 60)}:${String(secondsRemaining % 60).padStart(2, '0')}`

  useEffect(() => {
    if (!timerRunning) return
    if (secondsRemaining <= 0) {
      setTimerRunning(false)
      return
    }
    const interval = setInterval(() => setSecondsRemaining((value) => Math.max(0, value - 1)), 1000)
    return () => clearInterval(interval)
  }, [timerRunning, secondsRemaining])

  function resetTimer() {
    const total = Number(minutes) * 60
    setSecondsRemaining(total > 0 ? total : 180)
    setTimerRunning(false)
  }

  function addResponse() {
    if (!responseText.trim()) return
    const entry = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: participantName.trim() || 'Anonymous participant',
      role: participantRole.trim() || 'Team member',
      prompt: activePrompt,
      text: responseText.trim(),
      timestamp: new Date().toLocaleString(),
    }
    setResponses((current) => [entry, ...current])
    setResponseText('')
  }

  function exportSummary() {
    const lines = [
      'Equal Voice Protocol Summary',
      `Meeting: ${meetingTitle}`,
      `Format: ${selectedFormat.label}`,
      `Decision Prompt: ${decisionPrompt}`,
      '',
      'Format Guidance:',
      selectedFormat.guidance,
      '',
      'Participant Contributions:',
      responses.length
        ? responses.map((response, index) => `${index + 1}. ${response.name} (${response.role})\nPrompt: ${response.prompt}\nResponse: ${response.text}\nSubmitted: ${response.timestamp}`).join('\n\n')
        : 'No responses entered.',
      '',
      'Debrief:',
      `What was heard? ${debrief.heard || 'Not completed.'}`,
      `What may still be missing? ${debrief.missing || 'Not completed.'}`,
      `Next communication adjustment: ${debrief.next || 'Not completed.'}`,
    ]

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${meetingTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_summary.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main>
      <section className="hero">
        <nav className="nav">
          <div className="brand"><span>EVP</span> Equal Voice Protocol</div>
          <a href="#demo" className="navButton">Start demo</a>
        </nav>
        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">Cultural Communications Prototype</p>
            <h1>Make every communication style visible before the team decides.</h1>
            <p className="lead">A guided meeting experience for multicultural, virtual, hybrid, in-person, and asynchronous teams.</p>
            <div className="heroActions">
              <a className="primary" href="#demo">Launch the tool</a>
              <a className="secondary" href="#how-it-works">How it works</a>
            </div>
          </div>
          <div className="heroImage" role="img" aria-label="Illustration of diverse team communication">
            <img src={`${import.meta.env.BASE_URL}cultural-dialogue.svg`} alt="Diverse cultural communication illustration" />
          </div>
        </div>
      </section>

      <section className="section introCards" id="how-it-works">
        <article>
          <span>01</span>
          <h2>Prepare</h2>
          <p>Participants receive the question before the meeting so fluency, rank, or speed do not control whose ideas count.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Equalize</h2>
          <p>The facilitator creates a structured round-robin that protects uninterrupted time for every participant.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Debrief</h2>
          <p>The team captures what was heard, what is still missing, and how communication should improve next time.</p>
        </article>
      </section>

      <section className="section demoShell" id="demo">
        <div className="sectionHeading">
          <p className="eyebrow">Working demonstration</p>
          <h2>Facilitator Console</h2>
          <p>Use this page during your recording to show how the protocol works from start to finish.</p>
        </div>

        <div className="consoleGrid">
          <div className="panel wide">
            <h3>Meeting setup</h3>
            <div className="formGrid">
              <label>Meeting title<input value={meetingTitle} onChange={(event) => setMeetingTitle(event.target.value)} /></label>
              <label>Decision prompt<input value={decisionPrompt} onChange={(event) => setDecisionPrompt(event.target.value)} /></label>
            </div>
          </div>

          <div className="panel formatPanel">
            <h3>Choose team format</h3>
            <div className="formatGrid">
              {formats.map((format) => (
                <button key={format.id} className={format.id === formatId ? 'format selected' : 'format'} onClick={() => setFormatId(format.id)}>
                  <span>{format.icon}</span>
                  <strong>{format.label}</strong>
                  <small>{format.description}</small>
                </button>
              ))}
            </div>
            <div className="guidance"><strong>{selectedFormat.label} guidance:</strong> {selectedFormat.guidance}</div>
          </div>

          <div className="panel timerPanel">
            <h3>Silent reflection</h3>
            <div className="timer">{timerDisplay}</div>
            <label>Minutes<input type="number" min="1" max="15" value={minutes} onChange={(event) => setMinutes(event.target.value)} /></label>
            <div className="buttonRow">
              <button className="primary small" onClick={() => setTimerRunning((value) => !value)}>{timerRunning ? 'Pause' : 'Start'}</button>
              <button className="secondary small" onClick={resetTimer}>Reset</button>
            </div>
            <p className="facilitatorLine">“We are starting with quiet reflection so the meeting does not only reward fast verbal processing.”</p>
          </div>

          <div className="panel stepsPanel">
            <h3>Protocol steps</h3>
            {protocolSteps.map(([title, text], index) => (
              <div className="step" key={title}>
                <span>{index + 1}</span>
                <div><strong>{title}</strong><p>{text}</p></div>
              </div>
            ))}
          </div>

          <div className="panel inputPanel">
            <h3>Participant input</h3>
            <div className="formGrid two">
              <label>Name<input placeholder="Optional" value={participantName} onChange={(event) => setParticipantName(event.target.value)} /></label>
              <label>Role/perspective<input placeholder="Developer, manager, student..." value={participantRole} onChange={(event) => setParticipantRole(event.target.value)} /></label>
            </div>
            <label>Prompt<select value={activePrompt} onChange={(event) => setActivePrompt(event.target.value)}>{starterPrompts.map((prompt) => <option key={prompt}>{prompt}</option>)}</select></label>
            <label>Response<textarea placeholder="Type a sample participant response here..." value={responseText} onChange={(event) => setResponseText(event.target.value)} /></label>
            <button className="primary full" onClick={addResponse}>Add contribution</button>
          </div>

          <div className="panel dashboardPanel">
            <div className="dashboardHead">
              <h3>Facilitator dashboard</h3>
              <button className="secondary small" onClick={exportSummary}>Export notes</button>
            </div>
            <div className="responseList">
              {responses.map((response) => (
                <article className="response" key={response.id}>
                  <button aria-label="Remove response" onClick={() => setResponses((current) => current.filter((item) => item.id !== response.id))}>×</button>
                  <strong>{response.name}</strong>
                  <small>{response.role} · {response.timestamp}</small>
                  <p className="promptText">{response.prompt}</p>
                  <p>{response.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel debriefPanel wide">
            <h3>Debrief and cultural communication reflection</h3>
            <div className="formGrid three">
              <label>What did we hear that may have been missed?<textarea value={debrief.heard} onChange={(event) => setDebrief((current) => ({ ...current, heard: event.target.value }))} /></label>
              <label>Whose perspective might still be missing?<textarea value={debrief.missing} onChange={(event) => setDebrief((current) => ({ ...current, missing: event.target.value }))} /></label>
              <label>What should we adjust next time?<textarea value={debrief.next} onChange={(event) => setDebrief((current) => ({ ...current, next: event.target.value }))} /></label>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>Equal Voice Protocol · CMN6096 Cultural Communications Lab · Working prototype for recorded demonstration</p>
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
