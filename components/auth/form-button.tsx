interface FormButtonProps {
  isLoading: boolean
  text: string
}

export default function FormButton({ isLoading, text }: FormButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:from-gray-600 disabled:to-gray-500 text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
    >
      {isLoading ? (
        <>
          <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          <span>Please wait...</span>
        </>
      ) : (
        text
      )}
    </button>
  )
}
