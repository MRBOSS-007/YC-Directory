import React from 'react'
import Form from 'next/form';

const searchform = () => {
  return (
    <Form action="/"  scroll= {false} className="@apply max-w-3xl w-full min-h-[80px] bg-white border-[5px] border-black rounded-[80px] text-[24px] mt-8 px-5 flex flex-row items-center gap-5;">
        <input
            name ="query"
            defaultValue=""
            type="text"
            className ='flex-1 font-bold placeholder:font-semibold placeholder:text-black-100 w-full h-auto outline-none;'
            placeholder="Search for startups"
        />
    </Form>
  )
}

export default searchform