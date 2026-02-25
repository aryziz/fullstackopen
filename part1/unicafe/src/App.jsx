import { useState } from 'react'

const Header = ({ text }) => {
  return (
    <h2>{text}</h2>
  )
}

const StatisticLine = ({ text, value }) => {
  return (
    <tr>
      <td scope="col">{text}</td>
      <td scope="col">{value}</td>
    </tr>
  )
}


const Statistics = (props) => {

  let all = props.good + props.neutral + props.bad;

  return (<div>

    <h2>Statistics</h2>
    <table>
      <tbody>
        <StatisticLine text="Good" value={props.good} />
        <StatisticLine text="Neutral" value={props.neutral} />
        <StatisticLine text="Bad" value={props.bad} />
        <StatisticLine text="All" value={all} />
        {all !== 0 && <StatisticLine text="Average" value={((props.good - props.bad) / all).toFixed(5)} />}
        {all !== 0 && <StatisticLine text="Positive" value={`${(props.good / all * 100).toFixed(5)}%`} />}
      </tbody>
    </table>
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
      {good + neutral + bad > 0 && <Statistics good={good} neutral={neutral} bad={bad} />}
      {good + neutral + bad === 0 && <p>No feedback given</p>}
    </div>
  )
}

export default App