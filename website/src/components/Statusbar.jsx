function Statusbar({ onOpenCalculations }) {
  return (
    <div className="flex justify-center">
      <button
        className="btn btn-accent btn-lg w-auto"
        onClick={onOpenCalculations}
      >
        🔬 CALCULATE
      </button>
    </div>
  )
}

export default Statusbar