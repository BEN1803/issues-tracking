'use client'
import { Button, TextArea, TextField } from '@radix-ui/themes'
import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import React from 'react'

const NewIssuePage = () => {
  return (
    <div className='max-w-xl space-y-3'>
        <TextField.Root placeholder='Enter Issue title'>
        </TextField.Root>

        <SimpleMDE placeholder='Enter Description'> </SimpleMDE>

        <Button>Submit issue</Button>
      
    </div>
  )
}

export default NewIssuePage
