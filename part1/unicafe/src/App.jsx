import { useState } from 'react'

const Header = ({ text }) => {
  return (
    <h2>{text}</h2>
  )
}

const MetricDisplay = ({ text, metric }) => {
  return (
    <p>{text}: {metric}</p>
  )
}


const Statistics = ({ data }) => {

  let all = data.good + data.neutral + data.bad;

  return (<div>
    <h2>Statistics</h2>
    <MetricDisplay text="Good" metric={data.good} />
    <MetricDisplay text="Neutral" metric={data.neutral} />
    <MetricDisplay text="Bad" metric={data.bad} />
    <MetricDisplay text="All" metric={all} />
    {all !== 0 && <MetricDisplay text="Average" metric={((data.good - data.bad) / all).toFixed(5)} />}
    {all !== 0 && <MetricDisplay text="Positive" metric={`${(data.good / all * 100).toFixed(5)}%`} />}
  </div>)
}

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  let stats = { good, neutral, bad };

  const handleGoodClick = () => {
    setGood(good => good + 1);
  }

  const handleNeutralClick = () => {
    setNeutral(neutral => neutral + 1);
  }

  const handleBadClick = () => {
    setBad(bad => bad + 1);
  }

  return (
    <div>
      <Header text="Give feedback!" />
      <Button onClick={handleGoodClick} text="Good" />
      <Button onClick={handleNeutralClick} text="Neutral" />
      <Button onClick={handleBadClick} text="Bad" />
      {good + neutral + bad > 0 && <Statistics data={stats} />}
      {good + neutral + bad === 0 && <p>No feedback given</p>}
    </div>
  )
}

export default App