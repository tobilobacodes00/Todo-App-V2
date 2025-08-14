````markdown
# How to Display Time in a Modern Format with Moment.js and Save to Local Storage

## 1. Install Moment.js
```bash
npm install moment
````

## 2. Import Moment.js

```javascript
import moment from 'moment';
```

## 3. Store the Creation Time of a Note in Local Storage

When adding a new note, store the time and also save it to local storage:

```javascript
const newNote = {
  title: noteTitle,
  description: noteDescription,
  createdAt: new Date().toISOString(),
};
const updatedNotes = [...notes, newNote];
setNotes(updatedNotes);
localStorage.setItem('notes', JSON.stringify(updatedNotes));
```

## 4. Retrieve Notes from Local Storage on Page Load

```javascript
useEffect(() => {
  const savedNotes = JSON.parse(localStorage.getItem('notes')) || [];
  setNotes(savedNotes);
}, []);
```

## 5. Display the Time in `x mins ago` Format

Use `moment().fromNow()` when rendering:

```javascript
<p>{moment(note.createdAt).fromNow()}</p>
```

## 6. Example Output

* **1 second ago**
* **5 minutes ago**
* **2 hours ago**
* **3 days ago**
* **a month ago**
* **2 years ago**

Moment.js will automatically handle AM/PM formatting and relative time.

```
```
