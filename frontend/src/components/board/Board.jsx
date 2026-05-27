import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import SkeletonCard from "../ui/SkeletonCard";
import TicketCard from "../cards/TicketCard";

const Board = ({
  tickets,
  onMove,
  onDelete,
  loading,
}) => {

  const columns = [
    {
      title: "Open",
      status: "open",
    },
    {
      title: "In Progress",
      status: "in_progress",
    },
    {
      title: "Resolved",
      status: "resolved",
    },
    {
      title: "Closed",
      status: "closed",
    },
  ];

  // Handle drag
  const handleDragEnd = async (
    result
  ) => {

    if (!result.destination) return;

    const sourceStatus =
      result.source.droppableId;

    const destinationStatus =
      result.destination.droppableId;

    // Ignore same column
    if (
      sourceStatus ===
      destinationStatus
    ) {
      return;
    }

    // Find dragged ticket
    const ticket = tickets.find(
      (t) => t._id === result.draggableId
    );

    if (!ticket) return;

    // Update status
    await onMove(
      ticket._id,
      destinationStatus
    );
  };

  return (
    <DragDropContext
      onDragEnd={handleDragEnd}
    >

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 mt-8">

        {columns.map((column) => {

          const columnTickets =
            tickets.filter(
              (ticket) =>
                ticket.status ===
                column.status
            );

          return (
            <Droppable
              droppableId={column.status}
              key={column.status}
            >

              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-4 min-h-[400px] md:min-h-[500px] border border-slate-700"
                >

                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">

                    <h2 className="text-xl font-bold">
                      {column.title}
                    </h2>

                    <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">
                      {
                        columnTickets.length
                      }
                    </span>

                  </div>

                  {/* Cards */}
                  <div className="space-y-4">

                    {loading ? (

  <>
    <SkeletonCard />
    <SkeletonCard />
  </>

) : columnTickets.length === 0 ? (

  <div className="text-slate-500 text-sm">
    📭 No tickets here
  </div>

) : (

  columnTickets.map(
    (
      ticket,
      index
    ) => (
      <Draggable
        draggableId={
          ticket._id
        }
        index={index}
        key={
          ticket._id
        }
      >

        {(provided) => (
          <div
            ref={
              provided.innerRef
            }
            {
              ...provided.draggableProps
            }
            {
              ...provided.dragHandleProps
            }
          >

            <TicketCard
              ticket={
                ticket
              }
              onMove={
                onMove
              }
              onDelete={
                onDelete
              }
            />

          </div>
        )}

      </Draggable>
    )
  )

)}
                    {provided.placeholder}

                  </div>

                </div>
              )}

            </Droppable>
          );
        })}

      </div>

    </DragDropContext>
  );
};

export default Board;