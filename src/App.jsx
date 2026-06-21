  import './App.css'
    import Navbar from './components/Navbar'
    import Hero   from './components/Hero'
    import About     from './components/About'
    import Skills    from './components/Skills'
    import Projects  from './components/Projects'
    import Education from './components/Education'
    import CVUpload  from './components/CVUpload'
    import Contact   from './components/Contact'
    import Footer    from './components/Footer'

    const portfolioData = {
      name:     'Semilore',                  
      title:    'Frontend Developer & UI Designer',
      bio:      'I build beautiful, responsive web experiences.',
      email:    'omolesemilore0@gmail.com',
      phone:    '+2349049164934',
      location: 'Lagos, Nigeria',
      github:   'github.com/Semilore1304',
      linkedin: 'linkedin.com/in/Semilore',
    }
    
    
    function App() {
      return (
        <div className="app">
          <Navbar ownerName="Semilore" />
          <Hero
            name="Semilore"
            title="Frontend Developer & UI Designer"
            bio="I build beautiful, responsive web experiences that make users smile."
            />
          <About
            name={"Semilore"}
            bio={"I build beautiful, responsive web experiences that make users smile."}
            email={'omolesemilore0@gmail.com'}
            phone={'+2349049164934'}
            location={'Lagos, Nigeria'}
            github={'github.com/Semilore1304'}
            linkedin={'linkedin.com/in/Semilore'}
          />
          <Skills />
          <Projects />
          <Education />
          <CVUpload />
          <Contact />
          <Footer ownerName={'Semilore'} />
        </div>
      )
    }
     export default App