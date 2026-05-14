import jsPDF from "jspdf"

function ResOutput({resoutput, loading}){

    const handleDownload = () => {
        const pdf = new jsPDF("p", "mm", "a4")
        const pageWidth = pdf.internal.pageSize.getWidth()
        const margin = 15
        const maxWidth = pageWidth - margin * 2
        const lineHeight = 7
        let y = 20

        const lines = pdf.splitTextToSize(resoutput, maxWidth)
        
        pdf.setFontSize(11)
        pdf.setFont("helvetica", "normal")

        lines.forEach(line => {
            if (y > 270) {
                pdf.addPage()
                y = 20
            }
            pdf.text(line, margin, y)
            y += lineHeight
        })

        pdf.save("resume.pdf")
    }
    
    return (
        <div className="resume-out">
            {loading && <p>Generating Your Resume...</p>}
            {!loading && resoutput && 
                <div>
                    <pre>{resoutput}</pre>
                    <button onClick={handleDownload}>Download PDF</button>
                </div>
            }
            {!loading && !resoutput && <p>Your resume will appear here</p>}
        </div>
    )
}


export default ResOutput;