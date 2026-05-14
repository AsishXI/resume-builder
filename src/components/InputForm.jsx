import { useState } from "react";
import * as pdfjsLib from "pdfjs-dist"
import pdfjsWorker from "pdfjs-dist/build/pdf.worker?url"
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker

function InputForm({ setResoutput,setLoading,loading }){
    const [file,setFile] = useState(null);
    const [job,setJob] = useState("");

    const handleGenerate = async () => {
        if (!file || !job) {
            alert("Please upload a resume and enter job description")
            return
        }
        setLoading(true)

        const arrBuff = await file.arrayBuffer()
        const pdf = await pdfjsLib.getDocument({data : arrBuff}).promise
        let resumeText = ""

        for(let i = 1;i <= pdf.numPages;i++){
            const page = await pdf.getPage(i)
            const content = await page.getTextContent()
            const text = content.items.map(item => item.str).join(" ")
            resumeText += text + "\n"
        }

        const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/generate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                resumeText: resumeText,
                jobDescription: job
            })
        })

        const data = await response.json()
        setResoutput(data.generatedResume)
        setLoading(false)
    }

    return(
        <div className="input-side">
            <div className="input-group">
                <label>Current Resume</label>
                <input type="file" onChange={e => setFile(e.target.files[0])} />
            </div>
            <div className="input-group">
                <label>Job Description</label>
                <textarea value={job} onChange={e => setJob(e.target.value)}></textarea>
            </div>
            <button onClick = {handleGenerate} disabled={loading}>Generate</button>
        </div>
    )
}

export default InputForm;