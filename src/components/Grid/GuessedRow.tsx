import { Cell } from './Cell'
import { RowStyled } from '../../styles'

type Props = {
  guess: string
}

const GuessedRow = ({ guess }: Props) => {

  return (
    <RowStyled>
      {guess.split('').map((letter, i) => (
        <Cell key={i} value={letter} status={'WRONG'} />
      ))}
    </RowStyled>
  )
}

export default GuessedRow