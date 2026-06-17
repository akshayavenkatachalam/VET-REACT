import {useState,useEffect} from "react"
function App(){

  const [name , setname]=  useState("");
  const [email,setemail]= usestate ("");
  const [department , setdepartment]= usestate ("");
  const [age ,setage]= usestate ("");
  const [students, setstudents] = usestate ([]);














  return (
    <div 
    style={{ 
      width : "700px"
      margin: "30px auto"
      padding: "25px"
      borderRadius :"15px"
      boxShadow :
        "0 0 15px rgba(0,0,0,0.2)"  
    }}
>
      

      <h1>
        style={{
          txtAlign :"center"
        }}

        Learner Registration



      </h1>

     <input 
       type = "text"
       
       placeholder="Enter Name "

       value={name}

       onChange= {(e) =>
         setName(e.target.value)

       }

       style={inputStyle}
       />

      <input 
         
      type="email"

      placeholder="Enter Email"

      value={email}

      onChange={(e) =>

        setEmail(e.target.value)
      }
  
       style={inputStyle}
       />

       <input
        
        type="text"

        placeholder="Enter Department"

        value={Departmrnt}

        onChange={(e) =>
          setDepartment(e.target.value)

        }
        style={inputstyle}
        />
        

        <input
        type="number"

        placeholder="Enter Age"

        value={age}
        onChange={(e)=>

          setAge(e.target.value)
        
        }
         style={inputStyle}
      />

        <button
            onClick= {handleSubmit}

            style={buttonStyle}
        >

        {

          editIndex !== null

          ?

          "update student"
          :
          "Add Student"

        }     
        </button>
        <h2>
          Student List
        </h2>

        <table
           
           border="1"
           cellpadding="10"
           style={{

            width:"100%",

            bordercollapse:
            "collapse"
           }}
           >

           <thead>
            <tr>
              <th>Name</th>

              <th>Email</th>

              <th>Department</th>

              <th>Age</th>

              <th>Actions</th>
          
              
          </tr>
           </thead>

           <tbody>
            {
              students.map(
                (student ,index) => (

                  <tr  key={index}>

                    <td>
                      {student.name}
                    </td>
                    
                    <td>
                      {student.email}
                    </td>

                    <td>
                      {student.department}
                    </td>
                    
                    <td>
                      {student.age}
                    </td>

                    <td>
                      <button>

                      onClick={() =>

                        handleEdit(index)

                      }
                     
                      edit
                      </button>

                      <button>

                        onclick={() =>
                        
                        handleDelete(index)
                        }

                        style={{
                          marginLeft:
                          "10px"
                        }}

                    >

                    Delete
                      </button>
                      </td>
                      </tr>

                      ))
                    }

            
           </tbody>
           </table>

           </div>
  ) 
}


