import MusicNoteIcon from '@mui/icons-material/MusicNote';
import Ticker from './components/Ticker';
import './VideoFooter.css';

function VideoFooter({ channel, description, song }) {
  return (
    <div className="videoFooter">
      <div className="videoFooter__text">
        <p>
          <b>@{channel}</b>
        </p>
        <p>{description}</p>
      </div>
      <div className="videoFooter__tickerContainer">
        <div className="videoFooter__ticker">
          <MusicNoteIcon className="videoFooter__icon" />
          <Ticker text={song} />
        </div>
        <img className="videoFooter__record" src="https://static.thenounproject.com/png/934821-200.png" alt="" />
      </div>
    </div>
  );
}

export default VideoFooter;
