import { useState, useEffect, JSX } from 'react'

import chatappBackground from '@images/chatapp.jpg'
import fullstackBackground from '@images/fullstackopen2019img.jpg'
import ilmoplaseBackground from '@images/ilmoplaseimg.jpg'
import portfolioBackground from '@images/portfolio.jpg'
import sportsBackground from '@images/sportscalendar.jpg'

import '@styles/Projects.scss'

interface Project {
	id: number,
	name: string,
	bgImg: string,
	active: boolean,
	description?: JSX.Element[],
	links?: Link[]
}

interface Link {
	name: string,
	url: string
}

const initialProjects = [
	{
		id: 0,
		name: "ATK-YTP 2026",
		active: true,
		description: [
			<p>
				Event page for ATK-YTP 2026: event info, programme details, map and other funny things.
			</p>,
			<p>
				<span style={{ color: "#5819a6" }}>Astro.js</span> with <span style={{ color: "#41b883" }}>Vue</span>, styling with CSS with GPT Sol and Luna assistance. Map component with Vue Leaflet.
			</p>,
		],
		links: [
			{ name: "Github", url: "https://github.com/Sundholm11/atk-ytp26" },
		]
	},
	{
		id: 1,
		name: "HybridiSpeksi 2024",
		active: false,
		description: [
			<p>
				Event page for HybridiSpeksi 2024 production. HybridiSpeksi is impro theater group for Natural- and Tech Science students.
			</p>,
			<p>
				<span style={{ color: "#e0490a" }}>Svelte</span> frontend with <span style={{ color: "#dd0e80" }}>GraphQL</span> wired to get the content from <span style={{ color: "#3859e6" }}>Wordpress</span> CMS.
				My responsibilities included setting up the GraphQL to dynamically retrieve and display content from CMS, so the page content could be completely edited and created in the Wordpress.
			</p>,
		],
		links: [
			{ name: "Github", url: "https://github.com/HybridiSpeksi/hs-2024" },
		]
	},
	{
		id: 2,
		name: "Chat-app",
		bgImg: chatappBackground,
		active: false,
		description: [
			<p>
				Fully functional chat-app. Connect with friends, send and receive messages in real time.
				Chat history available for those who connect later.
			</p>,
			<p>
				<span style={{ color: "darkcyan" }}>React</span> front with <span style={{ color: "#764abc" }}>Redux</span> state management,
				Node.js <span style={{ color: "#259dff" }}>Express</span> backend connected to <span style={{ color: "#026e00" }}>Mongo DB</span>.
				Connection between clients set up with <span style={{ color: "#616161" }}>Socket.io</span>.
				Styling with <span style={{ color: "darkcyan" }}>Semantic UI</span> components.
			</p>,
		],
		links: [
			{ name: "Github", url: "https://github.com/Sundholm11/chat-app" },
			//{ name: "Render/Deploy", url: "https://chat-app-ovoq.onrender.com/" }
		]
	},
		{
		id: 3,
		name: "Sportscalendar",
		bgImg: sportsBackground,
		active: false,
		description: [
			<p>
				Calendar to quickly view CampusSport gym activity.
			</p>,
			<p>
				<span style={{ color: "#41b883" }}>Vue</span> frontend, <span style={{ color: "#259dff" }}>Express</span> backend
				with custom built webscrapers for gym data.
			</p>
		],
		links: [
			{ name: "Github", url: "https://github.com/Sundholm11/sportscalendar"},
			{ name: "Live", url: "https://sportscalendar.onrender.com" }
		]
	},
	{
		id: 4,
		name: "Fullstackopen 2019",
		bgImg: fullstackBackground,
		active: false, 
		description: [
			<p>
				Fullstackopen 2019 class material. Course organized by University of Helsinki features a deep dive on modern web-development.
			</p>,
			<p>
				Frameworks and libraries such as <span style={{ color: "darkcyan" }}>React</span>, <span style={{ color: "#764abc" }}>Redux</span>, <span style={{ color: "#026e00" }}>Node.js</span> with <span style={{ color: "#259dff" }}>Express</span> and <span style={{ color: "#026e00" }}>Mongo DB</span> were
				thoroughly introduced during the course.
			</p>
		],
		links: [
			{ name: "Github", url: "https://github.com/Sundholm11/fullstackopen2019" }
		]
	},
	{
		id: 5,
		name: "Ilmot-plaseeraus",
		bgImg: ilmoplaseBackground,
		active: false,
		description: [
			<p>
				Ilmot-plaseeraus is an automated seating generator for Finnish sitz type of events.
				The placing algorithm will receive a list of persons with wishes and returns a ready made seating order for them.
				Algorithm takes into account seating wishes for friends, and tries to fill with old style male-female order as well.
			</p>,
			<p>
				Responsible for creating a GUI for presentation. GUI was made
				with <span style={{ color: "#4682b4" }}>Python</span> tkinter.
				The program also allows for Excel (.xlsx) export.
			</p>
		],
		links: [
			{ name: "Github", url: "https://github.com/asteriskiry/ilmot-plaseeraus"}
		]
	},
	{
		id: 6,
		name: "Portfolio-page",
		bgImg: portfolioBackground,
		active: false,
		description: [
			<p>
				First dip to try out TypeScript.
			</p>,
			<p>
				Made with TypeScript <span style={{ color: "darkcyan" }}>React</span> and
				custom <span style={{ color: "#be4080" }}>SCSS</span> styling.
			</p>
		],
		links: [
			{ name: "Github", url: "https://github.com/Sundholm11/portfolio"}
		]
	},
]

const Projects: React.FC = () => {
	const[projects, setProjects] = useState<Array<Project>>([])
	const[focusedProject, setFocusedProject] = useState<Project>()

	useEffect(() => {
		initProjects()
	}, [])

	const handleProjectChange = (event: React.MouseEvent<HTMLLIElement, MouseEvent>) => {
		const newFocusedProject = {...projects[event.currentTarget.value], active: true }
		const firstUpdate = projects.map(p => p.id === focusedProject?.id ? {...p, active: false} : p)
		const updatedProjects = firstUpdate.map(p => p.id === newFocusedProject.id ? newFocusedProject : p)
		setFocusedProject(newFocusedProject)
		setProjects(updatedProjects)
	}

	const initProjects = () => {
		setFocusedProject(initialProjects[0])
		setProjects(projects.concat(initialProjects))
	}

	return (
		<div id="projects" className="mainContainer" style={{ backgroundColor: "#f3f3f3" }}>
			<div className="projectsLeftContainer childContainer">
				<ul>
					<h2>Projects</h2>
					{projects.map( (project: any) =>
					<li key={project.id}
						value={project.id}
						onClick={handleProjectChange}>
							{project.name}
							{project.active ? <div className="triangleRight"></div> : null}
					</li>)}
				</ul>
			</div>
			<div className="projectsRightContainer childContainer">
				<div className="focusedProject">
					<h2>{focusedProject?.name}</h2>
					{focusedProject?.description?.map(part => {
						return (
							<div key={Math.random() * 1000}>
								{ part }
								<br/>
							</div>
						)})}
					{focusedProject?.links?.map(link => {
						return (
							<a key={Math.random() * 1000} href={`${link.url}`}>{link.name}</a>
						)})}
				</div>
				{/*<div className="backgroundProject" style={{ backgroundImage: `url(${focusedProject?.bgImg})` }} />*/}
			</div>
		</div>
	)
}

export default Projects