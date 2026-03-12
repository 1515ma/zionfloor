import { useEffect, useRef } from 'react'

export default function FloatingLeaves({ color = 'rgba(22,163,74,0.08)', count = 18 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let leaves = []

    function resize() {
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight
    }

    class Leaf {
      constructor() { this.reset(true) }
      reset(initial) {
        this.x = Math.random() * canvas.width
        this.y = initial ? Math.random() * canvas.height : -30
        this.size = Math.random() * 18 + 10
        this.speedY = Math.random() * 0.4 + 0.15
        this.speedX = (Math.random() - 0.5) * 0.4
        this.rotation = Math.random() * Math.PI * 2
        this.rotSpeed = (Math.random() - 0.5) * 0.015
        this.wobble = Math.random() * Math.PI * 2
        this.wobbleSpeed = Math.random() * 0.02 + 0.01
        this.opacity = Math.random() * 0.5 + 0.15
      }
      update() {
        this.y += this.speedY
        this.wobble += this.wobbleSpeed
        this.x += this.speedX + Math.sin(this.wobble) * 0.3
        this.rotation += this.rotSpeed
        if (this.y > canvas.height + 30) this.reset(false)
        if (this.x < -30) this.x = canvas.width + 30
        if (this.x > canvas.width + 30) this.x = -30
      }
      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.globalAlpha = this.opacity

        // Leaf shape
        ctx.beginPath()
        ctx.moveTo(0, -this.size / 2)
        ctx.bezierCurveTo(this.size / 2, -this.size / 4, this.size / 2, this.size / 4, 0, this.size / 2)
        ctx.bezierCurveTo(-this.size / 2, this.size / 4, -this.size / 2, -this.size / 4, 0, -this.size / 2)
        ctx.fillStyle = color
        ctx.fill()

        // Leaf vein
        ctx.beginPath()
        ctx.moveTo(0, -this.size / 2)
        ctx.lineTo(0, this.size / 2)
        ctx.strokeStyle = color
        ctx.lineWidth = 0.5
        ctx.stroke()

        ctx.restore()
      }
    }

    function init() {
      resize()
      leaves = []
      const actualCount = Math.min(count, Math.floor((canvas.width * canvas.height) / 25000))
      for (let i = 0; i < actualCount; i++) leaves.push(new Leaf())
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      leaves.forEach(l => { l.update(); l.draw() })
      animationId = requestAnimationFrame(animate)
    }

    init()
    animate()
    window.addEventListener('resize', init)
    return () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', init) }
  }, [color, count])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />
}
