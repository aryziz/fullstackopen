import { useState } from 'react'

const Button = ({ handleClick, text }) => (
  <button onClick={handleClick}>{text}</button>
)

const Header = ({ text }) => <h1>{text}</h1>

const Anecdote = ({ anecdote }) => <p>{anecdote}</p>

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))
  const [topIndex, setTopIndex] = useState(null) // index of “most voted” (random among ties)

  const handleClickAnecdote = () => {
    setSelected(Math.floor(Math.random() * anecdotes.length))
  }

  const handleClickVote = () => {
    const copy = [...votes]
    copy[selected] += 1
    setVotes(copy)

    const max = Math.max(...copy)
    const tied = copy
      .map((v, i) => (v === max ? i : null))
      .filter((i) => i !== null)

    const randomWinnerIndex = tied[Math.floor(Math.random() * tied.length)]
    setTopIndex(randomWinnerIndex)
  }

  return (
    <div>
      <Header text="Anecdote of the day" />
      <Anecdote anecdote={anecdotes[selected]} />
      <p>has {votes[selected]} votes</p>
      <Button handleClick={handleClickVote} text="Vote" />
      <Button handleClick={handleClickAnecdote} text="Next anecdote" />

      <Header text="Anecdote with most votes" />
      {topIndex === null ? (
        <p>No votes yet.</p>
      ) : (
        <>
          <Anecdote anecdote={anecdotes[topIndex]} />
          <p>has {votes[topIndex]} votes</p>
        </>
      )}
    </div>
  )
}

export default App