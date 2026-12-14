import './MemoryItem.css'

// This component displays one individual memory
function MemoryItem({ memory, onDelete }) {
  return (
    <article className="memory-item">

      {/* Displays the uploaded memory photo */}
      <img
        src={memory.photoPreview}
        alt={memory.title}
        className="memory-item-image"
      />

      <div className="memory-item-content">
        <h3>{memory.title}</h3>
        <p>{memory.description}</p>
        <span className="memory-date">
          {memory.date}
        </span>
        {/* Calls the onDelete function when the user clicks Delete */}
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(memory.id)}
        >
          Delete
        </button>

      </div>

    </article>
  )
}

export default MemoryItem