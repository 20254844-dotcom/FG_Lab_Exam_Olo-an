import './App.css'
import Button from './Button.tsx'
import Member from './MemberCard.tsx';


function App() {
  const handleSave = () => alert("Saved!");
  const handleCancel = () => alert("Cancelled!");
  return (
    <>
    <section>
      <h1>University Club Member Dashboard</h1>
          <Member 
            name = "Vejee Jon D. Olo-an"
            course = "BSIT"
            status = "Active"
            email = "vjon@gmail.com"
            phone = "09123456789"
          />
          <hr></hr>
            <Member 
              name = "Abdulbari Panansar"
              course = "BSCS"
              status = "Inactive"
              email = "abdul@gmail.com"
              phone = "09235679302"
            />
          <hr></hr>
            <Member 
              name = "Angelon Mangili"
              course = "BSCpE"
              status = "Active"
              email = "amangili@gmail.com"
              phone = "09663629356"
            />
          <hr></hr>
          <Button label="Save" onClick={handleSave} />
          <Button label="Cancel" onClick={handleCancel} />
    </section>

    </>

  )
}

export default App