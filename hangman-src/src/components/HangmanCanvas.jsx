import { useEffect, useRef } from 'react'

function HangmanCanvas({ wrongCount }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = '#1e293b'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'

    // Gallows frame (always drawn)
    ctx.beginPath()
    // Vertical post
    ctx.moveTo(45, 195)
    ctx.lineTo(45, 15)
    // Top horizontal beam
    ctx.lineTo(135, 15)
    // Short rope
    ctx.lineTo(135, 38)
    ctx.stroke()

    // 1. Head
    if (wrongCount >= 1) {
      ctx.beginPath()
      ctx.arc(135, 56, 18, 0, Math.PI * 2)
      ctx.stroke()
    }

    // 2. Body
    if (wrongCount >= 2) {
      ctx.beginPath()
      ctx.moveTo(135, 74)
      ctx.lineTo(135, 130)
      ctx.stroke()
    }

    // 3. Left Arm
    if (wrongCount >= 3) {
      ctx.beginPath()
      ctx.moveTo(135, 88)
      ctx.lineTo(108, 112)
      ctx.stroke()
    }

    // 4. Right Arm
    if (wrongCount >= 4) {
      ctx.beginPath()
      ctx.moveTo(135, 88)
      ctx.lineTo(162, 112)
      ctx.stroke()
    }

    // 5. Left Leg
    if (wrongCount >= 5) {
      ctx.beginPath()
      ctx.moveTo(135, 130)
      ctx.lineTo(112, 168)
      ctx.stroke()
    }

    // 6. Right Leg
    if (wrongCount >= 6) {
      ctx.beginPath()
      ctx.moveTo(135, 130)
      ctx.lineTo(158, 168)
      ctx.stroke()
    }
  }, [wrongCount])

  return (
    <canvas
      ref={canvasRef}
      width={200}
      height={205}
      className="hangman-canvas"
      aria-label={`Hangman drawing with ${wrongCount} incorrect attempts`}
    />
  )
}

export default HangmanCanvas
