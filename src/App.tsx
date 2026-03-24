import { useState } from 'react'
import './App.css'

interface MaintenanceGuide {
  id: string
  title: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  steps: string[]
  tools: string[]
  image: string
}

const guides: MaintenanceGuide[] = [
  {
    id: '1',
    title: 'Fix Leaky Faucet',
    category: 'Plumbing',
    difficulty: 'Easy',
    tools: ['Adjustable Wrench', 'Replacement Washer', 'Plumber\'s Tape'],
    image: '🚰',
    steps: [
      'Turn off water supply under sink',
      'Remove faucet handle using wrench',
      'Replace old washer with new one',
      'Apply plumber\'s tape to threads',
      'Reassemble faucet handle',
      'Turn water back on and test'
    ]
  },
  {
    id: '2',
    title: 'Replace Door Hinge',
    category: 'Carpentry',
    difficulty: 'Medium',
    tools: ['Screwdriver', 'New Hinge', 'Pencil', 'Drill'],
    image: '🚪',
    steps: [
      'Mark hinge position on door and frame',
      'Remove old hinge screws',
      'Chisel out hinge mortise if needed',
      'Position new hinge and mark screw holes',
      'Drill pilot holes',
      'Attach new hinge with screws',
      'Test door swing'
    ]
  },
  {
    id: '3',
    title: 'Reset Circuit Breaker',
    category: 'Electrical',
    difficulty: 'Easy',
    tools: ['Flashlight', 'Rubber Gloves'],
    image: '⚡',
    steps: [
      'Locate your electrical panel',
      'Find the tripped breaker (switch in middle position)',
      'Turn breaker fully OFF first',
      'Then flip breaker back ON',
      'Test affected outlets/lights',
      'If it trips again, call an electrician'
    ]
  },
  {
    id: '4',
    title: 'Patch Drywall Hole',
    category: 'Carpentry',
    difficulty: 'Medium',
    tools: ['Drywall Patch Kit', 'Putty Knife', 'Sandpaper', 'Paint'],
    image: '🧱',
    steps: [
      'Clean edges of hole',
      'Apply self-adhesive patch over hole',
      'Spread joint compound over patch',
      'Let dry 24 hours',
      'Sand smooth',
      'Apply second coat if needed',
      'Prime and paint to match wall'
    ]
  },
  {
    id: '5',
    title: 'Clean AC Filter',
    category: 'HVAC',
    difficulty: 'Easy',
    tools: ['Vacuum', 'Mild Soap', 'Water'],
    image: '❄️',
    steps: [
      'Turn off AC unit',
      'Locate and remove filter',
      'Vacuum loose dust and debris',
      'Wash with mild soap and water',
      'Let dry completely (2-3 hours)',
      'Reinstall filter',
      'Turn AC back on'
    ]
  },
  {
    id: '6',
    title: 'Unclog Kitchen Drain',
    category: 'Plumbing',
    difficulty: 'Medium',
    tools: ['Plunger', 'Drain Snake', 'Bucket', 'Gloves'],
    image: '🧼',
    steps: [
      'Remove any visible debris from drain',
      'Fill sink with 3-4 inches of water',
      'Place plunger over drain',
      'Plunge vigorously 15-20 times',
      'If still clogged, use drain snake',
      'Run hot water to clear remaining debris'
    ]
  }
]

function App() {
  const [selectedGuide, setSelectedGuide] = useState<MaintenanceGuide | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [filter, setFilter] = useState<string>('All')

  const categories = ['All', ...Array.from(new Set(guides.map(g => g.category)))]
  const filteredGuides = filter === 'All' 
    ? guides 
    : guides.filter(g => g.category === filter)

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return '#4ade80'
      case 'Medium': return '#fbbf24'
      case 'Hard': return '#f87171'
      default: return '#94a3b8'
    }
  }

  if (selectedGuide) {
    const progress = ((currentStep + 1) / selectedGuide.steps.length) * 100

    return (
      <div className="guide-view">
        <button 
          className="back-btn"
          onClick={() => {
            setSelectedGuide(null)
            setCurrentStep(0)
          }}
        >
          ← Back to Guides
        </button>

        <div className="guide-header">
          <div className="guide-icon">{selectedGuide.image}</div>
          <h1>{selectedGuide.title}</h1>
          <span 
            className="difficulty-badge"
            style={{ backgroundColor: getDifficultyColor(selectedGuide.difficulty) }}
          >
            {selectedGuide.difficulty}
          </span>
        </div>

        <div className="tools-needed">
          <h3>🛠️ Tools Needed:</h3>
          <ul>
            {selectedGuide.tools.map((tool, i) => (
              <li key={i}>{tool}</li>
            ))}
          </ul>
        </div>

        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="progress-text">
          Step {currentStep + 1} of {selectedGuide.steps.length}
        </p>

        <div className="step-card">
          <div className="step-number">Step {currentStep + 1}</div>
          <p className="step-instruction">{selectedGuide.steps[currentStep]}</p>
        </div>

        <div className="step-navigation">
          <button
            disabled={currentStep === 0}
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            ← Previous
          </button>
          {currentStep < selectedGuide.steps.length - 1 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
            >
              Next →
            </button>
          ) : (
            <button
              className="complete-btn"
              onClick={() => {
                alert('Great job! Maintenance task completed! 🎉')
                setSelectedGuide(null)
                setCurrentStep(0)
              }}
            >
              ✓ Complete
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header>
        <h1>🔧 MRM Assistant</h1>
        <p>Mixed Reality Maintenance - Your DIY Repair Guide</p>
      </header>

      <div className="filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={filter === cat ? 'active' : ''}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="guides-grid">
        {filteredGuides.map(guide => (
          <div 
            key={guide.id} 
            className="guide-card"
            onClick={() => setSelectedGuide(guide)}
          >
            <div className="card-icon">{guide.image}</div>
            <h3>{guide.title}</h3>
            <div className="card-meta">
              <span className="category">{guide.category}</span>
              <span 
                className="difficulty"
                style={{ color: getDifficultyColor(guide.difficulty) }}
              >
                {guide.difficulty}
              </span>
            </div>
            <p className="step-count">{guide.steps.length} steps</p>
          </div>
        ))}
      </div>

      {filteredGuides.length === 0 && (
        <div className="no-results">
          <p>No guides found in this category</p>
        </div>
      )}
    </div>
  )
}

export default App
