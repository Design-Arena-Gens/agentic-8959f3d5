'use client'

import { useState } from 'react'
import styles from './page.module.css'

type Exercise = {
  id: number
  type: 'vocabulary' | 'grammar' | 'listening'
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

const exercises: Exercise[] = [
  {
    id: 1,
    type: 'vocabulary',
    question: 'Co znaczy "Góðan daginn"?',
    options: ['Dobry wieczór', 'Dzień dobry', 'Dobranoc', 'Do widzenia'],
    correctAnswer: 1,
    explanation: 'Góðan daginn to powitanie używane w ciągu dnia (Dzień dobry)'
  },
  {
    id: 2,
    type: 'vocabulary',
    question: 'Jak powiedzieć "dziękuję" po islandzku?',
    options: ['Takk', 'Fyrirgefðu', 'Já', 'Nei'],
    correctAnswer: 0,
    explanation: 'Takk lub Takk fyrir to po islandzku "dziękuję"'
  },
  {
    id: 3,
    type: 'grammar',
    question: 'Jaka jest liczba mnoga słowa "hestur" (koń)?',
    options: ['hesti', 'hestar', 'hestur', 'hesta'],
    correctAnswer: 1,
    explanation: 'Hestur (koń) w liczbie mnogiej mianownik to "hestar"'
  },
  {
    id: 4,
    type: 'vocabulary',
    question: 'Co znaczy "vatn"?',
    options: ['Ogień', 'Woda', 'Ziemia', 'Powietrze'],
    correctAnswer: 1,
    explanation: 'Vatn to po islandzku "woda"'
  },
  {
    id: 5,
    type: 'vocabulary',
    question: 'Jak powiedzieć "tak" po islandzku?',
    options: ['Nei', 'Já', 'Kannski', 'Aldrei'],
    correctAnswer: 1,
    explanation: 'Já to po islandzku "tak"'
  },
  {
    id: 6,
    type: 'grammar',
    question: 'Które słowo oznacza "jestem" (1 osoba l.poj.)?',
    options: ['ert', 'er', 'erum', 'eruð'],
    correctAnswer: 1,
    explanation: 'Ég er = Ja jestem (czasownik vera - być)'
  },
  {
    id: 7,
    type: 'vocabulary',
    question: 'Co znaczy "bók"?',
    options: ['Stół', 'Książka', 'Krzesło', 'Okno'],
    correctAnswer: 1,
    explanation: 'Bók to po islandzku "książka"'
  },
  {
    id: 8,
    type: 'vocabulary',
    question: 'Jak powiedzieć "do widzenia"?',
    options: ['Halló', 'Góðan daginn', 'Bless', 'Takk'],
    correctAnswer: 2,
    explanation: 'Bless lub Bless bless to pożegnanie po islandzku'
  },
  {
    id: 9,
    type: 'grammar',
    question: 'Która forma jest poprawna: "Ég ____ í skóla" (Idę do szkoły)',
    options: ['fer', 'ferð', 'förum', 'fara'],
    correctAnswer: 0,
    explanation: 'Ég fer = Ja idę (czasownik fara - iść/jechać)'
  },
  {
    id: 10,
    type: 'vocabulary',
    question: 'Co znaczy "hundur"?',
    options: ['Kot', 'Pies', 'Ptak', 'Ryba'],
    correctAnswer: 1,
    explanation: 'Hundur to po islandzku "pies"'
  }
]

export default function Home() {
  const [currentExercise, setCurrentExercise] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  const exercise = exercises[currentExercise]

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return

    setShowResult(true)
    if (selectedAnswer === exercise.correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setCompleted(true)
    }
  }

  const handleRestart = () => {
    setCurrentExercise(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setCompleted(false)
  }

  if (completed) {
    return (
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.completedCard}>
            <h1 className={styles.title}>🎉 Gratulacje!</h1>
            <p className={styles.finalScore}>
              Twój wynik: {score} / {exercises.length}
            </p>
            <p className={styles.percentage}>
              {Math.round((score / exercises.length) * 100)}%
            </p>
            <button onClick={handleRestart} className={styles.restartButton}>
              🔄 Rozpocznij od nowa
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>🇮🇸 Nauka Islandzkiego</h1>
          <div className={styles.progress}>
            Pytanie {currentExercise + 1} / {exercises.length}
          </div>
          <div className={styles.score}>Wynik: {score}</div>
        </div>

        <div className={styles.exerciseCard}>
          <div className={styles.exerciseType}>
            {exercise.type === 'vocabulary' && '📚 Słownictwo'}
            {exercise.type === 'grammar' && '✏️ Gramatyka'}
            {exercise.type === 'listening' && '🎧 Słuchanie'}
          </div>

          <h2 className={styles.question}>{exercise.question}</h2>

          <div className={styles.options}>
            {exercise.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className={`${styles.option} ${
                  selectedAnswer === index ? styles.selected : ''
                } ${
                  showResult && index === exercise.correctAnswer
                    ? styles.correct
                    : ''
                } ${
                  showResult &&
                  selectedAnswer === index &&
                  index !== exercise.correctAnswer
                    ? styles.incorrect
                    : ''
                }`}
                disabled={showResult}
              >
                {option}
              </button>
            ))}
          </div>

          {showResult && (
            <div className={styles.result}>
              {selectedAnswer === exercise.correctAnswer ? (
                <div className={styles.correctMessage}>
                  <span className={styles.resultIcon}>✅</span>
                  <span>Świetnie! Poprawna odpowiedź!</span>
                </div>
              ) : (
                <div className={styles.incorrectMessage}>
                  <span className={styles.resultIcon}>❌</span>
                  <span>Niestety, niepoprawna odpowiedź.</span>
                </div>
              )}
              {exercise.explanation && (
                <p className={styles.explanation}>{exercise.explanation}</p>
              )}
            </div>
          )}

          <div className={styles.buttons}>
            {!showResult ? (
              <button
                onClick={handleSubmit}
                className={styles.submitButton}
                disabled={selectedAnswer === null}
              >
                Sprawdź odpowiedź
              </button>
            ) : (
              <button onClick={handleNext} className={styles.nextButton}>
                {currentExercise < exercises.length - 1
                  ? 'Następne pytanie →'
                  : 'Zakończ test'}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
