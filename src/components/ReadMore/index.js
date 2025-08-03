import {useState} from 'react'
import {
  ReadMoreContainer,
  ReadMoreCard,
  ReadMoreHeading,
  ReadMoreImage,
  ReadMoreDescription,
  ReadMoreButton,
} from './styledComponents'

const ReadMore = props => {
  const [isReadMore, setIsReadMore] = useState(false)
  const {reactHooksDescription} = props

  const onToggleReadMore = () => {
    setIsReadMore(prevState => !prevState)
  }

  const displayText = isReadMore
    ? reactHooksDescription
    : reactHooksDescription.slice(0, 170)

  const buttonText = isReadMore ? 'Read Less' : 'Read More'

  return (
    <ReadMoreContainer>
      <ReadMoreCard>
        <ReadMoreHeading>React Hooks</ReadMoreHeading>
        <ReadMoreImage
          src="https://assets.ccbp.in/frontend/hooks/react-hooks-img.png"
          alt="react hooks"
        />
        <ReadMoreDescription>{displayText}</ReadMoreDescription>
        <ReadMoreButton onClick={onToggleReadMore}>
          {buttonText}
        </ReadMoreButton>
      </ReadMoreCard>
    </ReadMoreContainer>
  )
}

export default ReadMore