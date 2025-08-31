export const templates = [
    {
        id:"blank",
        label:"Blank Document",
        imageUrl:"/blank-document.svg",
        initialContent:""
    },
    {
        id:"business",
        label:"Business Letter",
        imageUrl:"/business-letter.svg",
        initialContent:`
        <h1>Business Letter</h1>
        <p>[Your Name]</p>
        <p>[Your Address]</p>
        <p>[City, State, ZIP Code]</p>
        <p>[Date]</p>

        <p>[Recipient’s Name]</p>
        <p>[Recipient’s Position]</p>
        <p>[Company Name]</p>
        <p>[Company Address]</p>

        <p>Dear [Recipient’s Name],</p>

        <p>I am writing to [state purpose of the letter].</p>
        <p>[Main body content here]</p>

        <p>Sincerely,</p>
        <p>[Your Name]</p>
    `
    },    
    {
        id:"cover",
        label:"Cover Letter",
        imageUrl:"/cover-letter.svg",
        initialContent:`
        <h1>Cover Letter</h1>
        <p>[Your Name]</p>
        <p>[Your Address]</p>
        <p>[City, State, ZIP Code]</p>
        <p>[Email Address] | [Phone Number]</p>
        <p>[Date]</p>

        <p>[Hiring Manager’s Name]</p>
        <p>[Company Name]</p>
        <p>[Company Address]</p>

        <p>Dear [Hiring Manager’s Name],</p>

        <p>I am excited to apply for the [Job Title] position at [Company Name]. With my background in [Your Skills/Experience], I am confident that I can contribute to your team.</p>

        <p>[Main body paragraph]</p>

        <p>Thank you for your time and consideration. I look forward to the opportunity to contribute to [Company Name].</p>

        <p>Sincerely,</p>
        <p>[Your Name]</p>
        `
    },
    {
        id:"letter",
        label:"Letter",
        imageUrl:"/letter.svg",
        initialContent:`
        <h1>Letter</h1>
        <p>[Your Name]</p>
        <p>[Your Address]</p>
        <p>[Date]</p>

        <p>Dear [Recipient’s Name],</p>

        <p>I hope this letter finds you well.</p>
        <p>[Main content of the letter]</p>

        <p>Best regards,</p>
        <p>[Your Name]</p>

        `
    },
    {
        id:"project",
        label:"Project Proposal",
        imageUrl:"/project-proposal.svg",
        initialContent:`
        <h1>Project Proposal</h1>
        <h2>Project Title</h2>
        <p>[Enter your project title here]</p>

        <h2>Introduction</h2>
        <p>[Briefly introduce the project]</p>

        <h2>Objectives</h2>
        <ul>
        <li>[Objective 1]</li>
        <li>[Objective 2]</li>
        <li>[Objective 3]</li>
        </ul>

        <h2>Methodology</h2>
        <p>[Describe how you will execute the project]</p>

        <h2>Expected Outcomes</h2>
        <p>[What results you expect]</p>


        `
    },
    {
        id:"resume",
        label:"Resume",
        imageUrl:"/resume.svg",
        initialContent:`
        <h1>[Your Name]</h1>
        <p>[Email Address] | [Phone Number] | [LinkedIn]</p>

        <h2>Summary</h2>
        <p>[A brief 2–3 sentence summary of your skills and experience]</p>

        <h2>Experience</h2>
        <h3>[Job Title] – [Company]</h3>
        <p>[Start Date] – [End Date]</p>
        <ul>
        <li>[Responsibility or Achievement 1]</li>
        <li>[Responsibility or Achievement 2]</li>
        </ul>

        <h2>Education</h2>
        <p>[Degree], [University], [Year]</p>

        <h2>Skills</h2>
        <ul>
        <li>[Skill 1]</li>
        <li>[Skill 2]</li>
        <li>[Skill 3]</li>
        </ul>

        `
    },
    {
        id:"software",
        label:"Software Proposal",
        imageUrl:"/software-proposal.svg",
        initialContent:`
        <h1>Software Proposal</h1>
        <h2>Project Overview</h2>
        <p>[Brief description of the software project]</p>

        <h2>Problem Statement</h2>
        <p>[What problem the software solves]</p>

        <h2>Proposed Solution</h2>
        <p>[How the software will address the problem]</p>

        <h2>Features</h2>
        <ul>
        <li>[Feature 1]</li>
        <li>[Feature 2]</li>
        <li>[Feature 3]</li>
        </ul>

        <h2>Timeline</h2>
        <p>[Estimated timeline for development]</p>

        <h2>Budget</h2>
        <p>[Estimated cost]</p>

        `
    },
]
