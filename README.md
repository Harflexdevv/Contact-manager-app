# 📌 Post Manager Application  

A small **React + TypeScript** application with full **CRUD functionality** using the [JSONPlaceholder API](https://jsonplaceholder.typicode.com).  

---
## Notes

- In real-world projects, I would use a `.env` file for environment variables to keep configuration flexible and secure.  
- Since this project uses a public API (`https://jsonplaceholder.typicode.com`), I’ve inlined the API URL directly in the code for easier review and to avoid setup issues when you run it locally.

## 🚀 Features  
- Fetch & display posts (title + body, limited to 10)  
- Create post (form with title + body, instantly updates UI)  
- Update post (edit existing posts with live UI updates)  
- Delete post (remove posts from API + UI)  
- TypeScript strict typing for props, state, and API responses  
- Error & success toast notifications  

---

## 🛠️ Tech Stack  
- React  
- TypeScript  
- React Hot Toast  
- Shadcn/UI + Tailwind CSS  
- JSONPlaceholder API  

---

## 📦 Installation & Setup  

Clone the repository:  
```bash
git clone https://github.com/your-username/post-manager.git
cd post-manager-app
