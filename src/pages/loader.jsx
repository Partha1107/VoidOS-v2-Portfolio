import { useState, useEffect, useRef } from "react";
import "../Ui/loader.css";

const KALI_ASCII = [
  "..............",
  "            ..,;:ccc,.",
  "          ......''';lxO.",
  ".....''''..........,:ld;",
  "           .';;;:::;,,.x,",
  "      ..'''.            0Xxoc:,.  ...",
  "  ....                ,ONkc;,;cokOdc',.",
  " .                   OMo           ':ddo.",
  "                    dMc               :OO;",
  "                    0M.                 .:o.",
  "                    ;Wd",
  "                     ;XO,",
  "                       ,d0Odlc;,..",
  "                           ..',;:cdOOd::,.",
  "                                    .:d;.':;.",
  "                                       'd,  .'",
  "                                         ;l   ..",
  "                                          .o",
  "                                            c",
  "                                            .'",
  "                                             ."
];

const LOGS = [
  { msg: "[  OK  ] Booting voidOS kernel...", delay: 500, type: 'service' },
  { msg: "[  OK  ] Mounting root filesystem...", delay: 200, type: 'service' },
  { msg: "[  OK  ] Loading kernel modules...", delay: 150, type: 'service' },
  { msg: "[  OK  ] Initializing network interfaces...", delay: 300, type: 'service' },
  { msg: "[  OK  ] Starting Metasploit RPC Server...", delay: 400, type: 'service' },
  { msg: "[  OK  ] Starting PostgreSQL Cluster 15-main...", delay: 150, type: 'service' },
  { msg: "[  OK  ] Starting OpenBSD Secure Shell server...", delay: 200, type: 'service' },
  { msg: "[  OK  ] Bypassing security protocols...", delay: 500, type: 'service', warn: true },
  { msg: "[  OK  ] Establishing secure connection...", delay: 300, type: 'service' },
  { msg: "[  OK  ] Injecting payload into memory...", delay: 400, type: 'service', warn: true },
  { msg: "[  OK  ] Access Granted.", delay: 300, type: 'service' }
];

export default function LoaderPage({ onComplete }) {
  const [showLogo, setShowLogo] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [typedCommand, setTypedCommand] = useState("");
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [showEndPrompt, setShowEndPrompt] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    let elapsed = 0;
    const timers = [];
    const command = "./start_voidOS.sh";

    // 1. Show ASCII logo
    timers.push(setTimeout(() => setShowLogo(true), 100));
    
    // 2. Show prompt
    timers.push(setTimeout(() => setShowPrompt(true), 600));

    // 3. Type command
    elapsed = 1200;
    for (let i = 0; i <= command.length; i++) {
      timers.push(setTimeout(() => {
        setTypedCommand(command.substring(0, i));
      }, elapsed));
      elapsed += 50; // typing speed
    }

    // 4. Start logs after hitting "enter"
    elapsed += 400; // pause after typing
    LOGS.forEach((log, i) => {
      elapsed += log.delay;
      timers.push(setTimeout(() => {
        setVisibleLogs(prev => [...prev, { ...log, id: i }]);
        if (bottomRef.current) {
          bottomRef.current.scrollIntoView({ behavior: "smooth" });
        }
      }, elapsed));
    });

    // 5. End prompt
    elapsed += 500;
    timers.push(setTimeout(() => {
      setShowEndPrompt(true);
      if (bottomRef.current) {
        bottomRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, elapsed));

    // 6. Exit
    const totalDuration = elapsed + 1200;
    timers.push(setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setHidden(true);
        if (onComplete) onComplete();
      }, 1000);
    }, totalDuration));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div className={`linux-root kali-theme${exiting ? " exiting" : ""}`}>
      <div className="linux-terminal">
        {showLogo && (
          <div className="kali-ascii">
            {KALI_ASCII.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
            <div className="kali-os-title">Kali GNU/Linux Rolling voidOS-amd64</div>
            <br />
          </div>
        )}

        {showPrompt && (
          <div className="linux-line">
            <span className="kali-prompt">
              <span className="kali-user">root@kali</span>
              <span className="kali-colon">:</span>
              <span className="kali-dir">~</span>
              <span className="kali-hash"># </span>
            </span>
            <span className="kali-command">{typedCommand}</span>
            {visibleLogs.length === 0 && <span className="linux-cursor-inline" />}
          </div>
        )}

        {visibleLogs.map((log) => (
          <div key={log.id} className="linux-line">
            <span className="linux-bracket">[</span>
            <span className="linux-ok">  OK  </span>
            <span className="linux-bracket">]</span>
            <span className={`linux-msg ${log.warn ? 'linux-warn' : ''}`}> {log.msg.replace('[  OK  ] ', '')}</span>
          </div>
        ))}

        {showEndPrompt && (
          <div className="linux-line" ref={bottomRef}>
            <span className="kali-prompt">
              <span className="kali-user">root@kali</span>
              <span className="kali-colon">:</span>
              <span className="kali-dir">~</span>
              <span className="kali-hash"># </span>
            </span>
            <span className="linux-cursor-inline" />
          </div>
        )}
        
        {!showEndPrompt && visibleLogs.length > 0 && (
          <div ref={bottomRef} />
        )}
      </div>
    </div>
  );
}