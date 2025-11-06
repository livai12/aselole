interface SuccessMessageProps {
  message: string
}

export default function SuccessMessage({ message }: SuccessMessageProps) {
  return (
    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm flex items-start gap-2 animate-slide-in">
      <span className="text-lg mt-0.5">✓</span>
      <span>{message}</span>
    </div>
  )
}
