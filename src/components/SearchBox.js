import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { useHistory } from 'react-router-dom'

const SearchBox = () => {
  const [keyword, setKeyword] = useState('')
  const history = useHistory()

  const submitHandler = (e) => {
    e.preventDefault()
    if (keyword.trim()) {
      history.push(`/search/${keyword}`)
    } else {
      history.push('/')
    }
  }

  return (
    <Form
      onSubmit={submitHandler}
      className='d-flex align-items-center w-100'
      style={{ maxWidth: '500px' }}
    >
      <Form.Control
        type='text'
        name='q'
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder='Search Products...'
        className='me-2 flex-grow-1'
      />
      <Button
        type='submit'
        variant='success'
        className='px-4'
        style={{ whiteSpace: 'nowrap' }}
      >
        Search
      </Button>
    </Form>
  )
}

export default SearchBox
