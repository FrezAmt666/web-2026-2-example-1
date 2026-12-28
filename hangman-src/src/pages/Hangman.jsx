import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { generate } from 'random-words'
import HangmanCanvas from '../components/HangmanCanvas'
import { useAuth } from '../context/useAuth'

const MAX_WRONG = 6
const SCORE_STORAGE_KEY = 'hangman_scores'

function pickRandomWord() {
  let candidate = ''
  for (let i = 0; i < 20; i += 1) {
    const word = generate({ minLength: 5, maxLength: 8 })
    if (typeof word === 'string' && /^[a-z]{5,8}$/i.test(word)) {
      candidate = word.toLowerCase()
      break
    }
  }
  return candidate || 'observe'
}

function loadScores() {
  try {
    const raw = localStorage.getItem(SCORE_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function calculateScore(won, totalAttempts, wrongAttempts) {
  if (!won) return 0
  return Math.max(5, 30 - wrongAttempts * 4 - Math.max(0, totalAttempts - 3))
}

function Hangman() {
  const { username, logout } = useAuth()
  const navigate = useNavigate()

  const [roundKey, setRoundKey] = useState(0)
  const [targetWord, setTargetWord] = useState(() => pickRandomWord())
  const [hint, setHint] = useState('')
  const [hintLoading, setHintLoading] = useState(true)
  const [hintError, setHintError] = useState(false)

  const [usedLetters, setUsedLetters] = useState([])
  const [revealedLetters, setRevealedLetters] = useState([])
  const [charInput, setCharInput] = useState('')
  const [wordInput, setWordInput] = useState('')

  const [attempts, setAttempts] = useState(0)
  const [wrongCount, setWrongCount] = useState(0)
  const [gameStatus, setGameStatus] = useState('playing') // 'playing' | 'won' | 'lost'
  const [scores, setScores] = useState(loadScores)

  useEffect(() => {
    let ignore = false

    async function fetchHint() {
      try {
        const response = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(targetWord)}`,
        )
        if (!response.ok) {
          throw new Error('Definition not found')
        }
        const data = await response.json()
        const definition = data?.[0]?.meanings?.[0]?.definitions?.[0]?.definition
        if (!definition) {
          throw new Error('Definition missing')
        }
        if (!ignore) {
          setHint(definition)
        }
      } catch {
        if (!ignore) {
          setHintError(true)
        }
      } finally {
        if (!ignore) {
          setHintLoading(false)
        }
      }
    }

    fetchHint()

    return () => {
      ignore = true
    }
  }, [targetWord, roundKey])

  function startNewRound() {
    setTargetWord(pickRandomWord())
    setRoundKey((prev) => prev + 1)
    setUsedLetters([])
    setRevealedLetters([])
    setCharInput('')
    setWordInput('')
    setAttempts(0)
    setWrongCount(0)
    setGameStatus('playing')
    setHint('')
    setHintError(false)
    setHintLoading(true)
  }

  function finishRound(won, nextAttempts, nextWrong) {
    const nextStatus = won ? 'won' : 'lost'
    setGameStatus(nextStatus)
    if (won) {
      const uniqueLetters = Array.from(new Set(targetWord.split('')))
      setRevealedLetters(uniqueLetters)
    }

    const roundRecord = {
      id: Date.now(),
      username,
      word: targetWord,
      score: calculateScore(won, nextAttempts, nextWrong),
      attempts: nextAttempts,
      wrongCount: nextWrong,
    }

    setScores((prev) => {
      const updated = [...prev, roundRecord]
      localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }

  function handleGuessChar(e) {
    e.preventDefault()
    if (gameStatus !== 'playing') return

    const letter = charInput.trim().toLowerCase()
    setCharInput('')

    // Ignore blank, invalid, or already tried single letters
    if (!/^[a-z]$/.test(letter) || usedLetters.includes(letter)) {
      return
    }

    const nextUsed = [...usedLetters, letter]
    const nextAttempts = attempts + 1
    setUsedLetters(nextUsed)
    setAttempts(nextAttempts)

    if (targetWord.includes(letter)) {
      const nextRevealed = revealedLetters.includes(letter)
        ? revealedLetters
        : [...revealedLetters, letter]
      setRevealedLetters(nextRevealed)

      const allRevealed = targetWord
        .split('')
        .every((ch) => nextRevealed.includes(ch))
      if (allRevealed) {
        finishRound(true, nextAttempts, wrongCount)
      }
    } else {
      const nextWrong = wrongCount + 1
      setWrongCount(nextWrong)
      if (nextWrong >= MAX_WRONG) {
        finishRound(false, nextAttempts, nextWrong)
      }
    }
  }

  function handleGuessWord(e) {
    e.preventDefault()
    if (gameStatus !== 'playing') return

    const guess = wordInput.trim().toLowerCase()
    // Ignore blank or invalid guesses
    if (!/^[a-z]+$/.test(guess)) {
      return
    }

    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)

    if (guess === targetWord) {
      finishRound(true, nextAttempts, wrongCount)
    } else {
      const nextWrong = wrongCount + 1
      setWrongCount(nextWrong)
      if (nextWrong >= MAX_WRONG) {
        finishRound(false, nextAttempts, nextWrong)
      }
    }
  }

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="game-page">
      <div className="game-wrapper">
        {/* Top section: Canvas + Hint */}
        <div className="top-section">
          <div className="canvas-box">
            <HangmanCanvas wrongCount={wrongCount} />
          </div>

          <div className="hint-box">
            {hintLoading && <p className="hint-text">Hint: Loading hint...</p>}
            {!hintLoading && !hintError && (
              <p className="hint-text">Hint: {hint}</p>
            )}
            {!hintLoading && hintError && (
              <div className="hint-error-box">
                <p className="hint-text">
                  Hint: Dictionary lookup failed for this word. You can play
                  without a hint or try another word.
                </p>
                {gameStatus === 'playing' && (
                  <button
                    type="button"
                    className="btn-control"
                    onClick={startNewRound}
                  >
                    Try Another Word
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <hr className="section-line" />

        {/* Middle section: Word boxes, Guess inputs, Used list, Logout */}
        <div className="controls-section">
          <div className="control-row">
            <span className="control-label">Word</span>
            <div className="word-boxes">
              {targetWord.split('').map((ch, idx) => (
                <div key={`${idx}-${ch}`} className="letter-box">
                  {revealedLetters.includes(ch) ? ch : ''}
                </div>
              ))}
            </div>
          </div>

          <form className="control-row" onSubmit={handleGuessChar}>
            <label htmlFor="guess-char" className="control-label">
              Guess Character
            </label>
            <div className="input-with-btn">
              <input
                id="guess-char"
                type="text"
                maxLength={1}
                className="char-input"
                value={charInput}
                onChange={(e) => setCharInput(e.target.value)}
                disabled={gameStatus !== 'playing'}
              />
              <button
                type="submit"
                className="btn-control"
                disabled={gameStatus !== 'playing'}
              >
                Guess
              </button>
            </div>
          </form>

          <form className="control-row" onSubmit={handleGuessWord}>
            <label htmlFor="guess-word" className="control-label">
              Guess Word
            </label>
            <div className="input-with-btn">
              <input
                id="guess-word"
                type="text"
                className="word-input"
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                disabled={gameStatus !== 'playing'}
              />
              <button
                type="submit"
                className="btn-control"
                disabled={gameStatus !== 'playing'}
              >
                Guess
              </button>
            </div>
          </form>

          <div className="control-row">
            <span className="control-label">Used</span>
            <span className="used-letters">{usedLetters.join(', ')}</span>
          </div>

          <div className="logout-row">
            <span className="player-tag">Player: {username}</span>
            <button
              type="button"
              className="btn-control"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>

        <hr className="section-line" />

        {/* Result & Play Again */}
        {gameStatus !== 'playing' && (
          <div className="result-section">
            {gameStatus === 'won' ? (
              <h2 className="result-win">You Win</h2>
            ) : (
              <div className="result-lose-wrap">
                <h2 className="result-lose">You Lose</h2>
                <p className="reveal-word">
                  The word was: <strong>{targetWord}</strong>
                </p>
              </div>
            )}
            <button
              type="button"
              className="play-again-btn"
              onClick={startNewRound}
            >
              Play Again
            </button>
          </div>
        )}

        {/* Score History */}
        {scores.length > 0 && (
          <div className="score-section">
            <h4 className="score-title">Score</h4>
            <table className="score-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Word</th>
                  <th>Score</th>
                  <th>Attempt</th>
                  <th>Wrong Guessed</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((item) => (
                  <tr key={item.id}>
                    <td>{item.username}</td>
                    <td>{item.word}</td>
                    <td>{item.score}</td>
                    <td>{item.attempts}</td>
                    <td>{item.wrongCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Hangman
