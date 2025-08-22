import { useState } from "react"
import TextInput from './inputs/TextInput'
import SelectInput from './inputs/SelectInput'
import TextAreaInput from './inputs/TextAreaInput'
import { AiOutlinePlus } from "react-icons/ai"; // Ant Design
import { AiOutlineEyeInvisible } from "react-icons/ai"; // Hide
import moment from 'moment';



const NoteForm = ({ notes, setNotes }) => {
    
        const [formData, setFormData] = useState({
            title: '',
            category: 'Work',
            priority: 'Medium',
            description: '',
            time: new Date().toISOString() // save raw date in ISO format

        });

        const [isFormVisible, setIsFormVisible] = useState(false);

        const handleChange = (e) => {
          setFormData({
            ...formData,
            [e.target.name]: e.target.value,
          })
        }

        const handleSubmit = (e) => {
            e.preventDefault();
            if (!formData.title) return;
        
        const newNote = { id: Date.now(), ...formData, time: new Date().toISOString()};

        setNotes([newNote, ...notes])

        setFormData({
            title: '',
            category: 'Work',
            priority: 'Medium',
            description: '',
            time: '' // store readable date & time
        })

         setIsFormVisible(false);
       }

    return ( 
        <>
            {/* Toggle Button */}

            <button type='button' onClick={() => setIsFormVisible(!isFormVisible)} className="w-full bg-gray-100 border border-green-300 text-green-400 py-2 rounded-lg cursor-pointer hover:bg-green-100 hover:border-green-300 transition mb-4">
                {isFormVisible 
                    ?  (
                    <>
                        <AiOutlineEyeInvisible className="text-green-500 inline w-5 h-5" />
                        Hide 
                    </>
                    ) 
                    : (
                    <>
                        <AiOutlinePlus className="text-green-600  w-5 mb-1 inline" />
                        Add New Todo
                    </>
                    )
               }
            </button>

            {/* Form */}
            { isFormVisible && (
                <form onSubmit={handleSubmit} className="mb-5 w-full bg-gray-100 text-black-400 py-2 rounded-lg  transition mb-4">
                <TextInput 
                    label='Todo Name'
                    name='title'
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <SelectInput 
                    label='Priority'
                    name='priority'
                    value={formData.priority}
                    onChange={handleChange}
                    options={[
                        { value: 'High', label: '🔴 High' },
                        { value: 'Medium', label: '🟠 Medium' },
                        { value: 'Low', label: '🟢 Low' }
                    ]}
                />

                <SelectInput 
                    label='Category'
                    name='category'
                    value={formData.category}
                    onChange={handleChange}
                    options={[
                        { value: 'Work', label: '💼  Work' },
                        { value: 'Personal', label: '👤 Personal' },
                        { value: 'Ideas', label: '💡 Ideas' }
                    ]}
                />

                <TextAreaInput
                    label='Description (optional)'
                    name='description'
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Explain what you need to do here... "
                />

            <button className="w-full bg-green-600 text-white py-2 rounded-lg cursor-pointer hover:bg-green-400">
            Add Todo
            </button>
        </form>
            )}
        
        </>
     );
}
 
export default NoteForm;
