export default function UserForm({ onUpdate }) {
  return (
    <div className="form-container">
      <h3>Registration Form</h3>
      <input name="name" placeholder="Enter Name" onChange={(e) => onUpdate(prev => ({...prev, name: e.target.value}))} />
      <input name="email" placeholder="Enter Email" onChange={(e) => onUpdate(prev => ({...prev, email: e.target.value}))} />
      <input name="password" type="password" placeholder="Enter Password" onChange={(e) => onUpdate(prev => ({...prev, password: e.target.value}))} />
    </div>
  );
}