import MainContent from './components/MainContent';
import logo from './assets/images/logo.png';

function App() {
  //const unusedVariable = 10; for lint error
  // add comments to test skipping workflow
  // add to trigger workflow
  return (
    <>
      <header>
        <div id="logo-img">
          <img src={logo} />
        </div>
        <h1>Learn & Master GitHub Actions</h1>
      </header>
      <MainContent />
    </>
  );
}

export default App;
