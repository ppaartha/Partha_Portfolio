import React from "react";
import conneqted from "../../assets/conneqtedagents.svg";
import reve from "../../assets/reve1.png";
import codelab from "../../assets/codelab.png";
import "./services.css";

const Services = () => {
  return (
    <section className="services section" id="experience">
      <h2 className="section__title">Experience</h2>
      <span className="section__subtitle">My Professional Journey</span>
      <div className="services__container container">
        <article className="services__role">
          <div className="services__role-header">
            <a href="https://conneqtedagents.ai/" target="_blank" rel="noopener noreferrer">
              <img
                src={conneqted}
                alt="ConneqtedAgents"
                className="company__img company__img--dark"
              />
            </a>
            <div className="services__role-heading">
              <h3 className="services__title">
                <a
                  href="https://conneqtedagents.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  ConneqtedAgents
                </a>
              </h3>
              <p className="services__role-title">AI Engineer</p>
              <span className="services__role-dates">Dec 2025 – Present</span>
            </div>
          </div>
          <ul className="services__list">
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Built a LangGraph multi-agent system for the{" "}
                <a
                  href="https://www.optiify.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  Optiify
                </a>{" "}
                copilot so building managers can automate after-hours HVAC
                governance, enabling plain-language tenant self-scheduling,
                usage logging and cost-leak prevention alongside real-time
                fault and issue management.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Designed tool-calling workflows (booking, FDD issues, reports,
                building context) with FastAPI, PostgreSQL and InfluxDB instead
                of stuffing raw building data into the prompt.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Built an automated evaluation pipeline benchmarking tool routing
                precision, argument extraction and multi-turn workflows, with
                format-aware BERTScore/ROUGE-L answer scoring.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Modelled the HVAC equipment hierarchy as a Neo4j knowledge graph
                (APOC, full-text search) and built a live point-condition
                time-series tool (MCP agent) with per-point InfluxDB queries
                over LLM-mapped date windows.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Added document RAG (Qdrant vector DB) over building functional
                documents to ground fault explanations in site-specific
                knowledge.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Cut multi-turn token cost by ~45% by compacting chat history and
                dropping checkpoint accumulation, with per-query token tracking
                and a guard against repeated tool-call loops.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Trained YOLO26 with SAHI for symbol detection and counting on
                large construction drawings, and an EfficientNet model for
                legend classification in{" "}
                <a
                  href="https://www.quantiify.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  Quantiify
                </a>
                .
              </p>
            </li>
          </ul>
        </article>

        <article className="services__role">
          <div className="services__role-header">
            <a href="https://www.revesoft.com/" target="_blank" rel="noopener noreferrer">
              <img src={reve} alt="REVE Systems" className="company__img" />
            </a>
            <div className="services__role-heading">
              <h3 className="services__title">REVE Systems</h3>
              <p className="services__role-title">Machine Learning Engineer</p>
              <span className="services__role-dates">Jan 2024 – Dec 2025</span>
            </div>
          </div>
          <ul className="services__list">
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Built a RAG chatbot for{" "}
                <a
                  href="https://www.revechat.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  REVE Chat
                </a>{" "}
                using GraphRAG, LightRAG, multimodal RAG, agentic RAG and
                LangChain, with hybrid search (BM25 + dense) for stronger
                responses.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Fine-tuned wav2vec 2.0 and Whisper for Bengali STT (
                <a
                  href="https://voice.bangla.gov.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  কথা
                </a>
                ) with PEFT-LoRA; evaluated on multiple test sets, including
                augmented data, to find model weaknesses.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Fine-tuned a VITS model for Bengali TTS (
                <a
                  href="https://read.bangla.gov.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  উচ্চারণ
                </a>
                ) with custom G2P phonemization for accurate pronunciation and
                natural prosody.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Developed a voice-based banking agent with an STT–chatbot–TTS
                pipeline to automate customer conversations.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Compressed models with quantization and ONNX for faster
                load/inference and offline use.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Implemented face liveness detection for the NTMC biometric
                authentication project using OpenCV, CNNs and MediaPipe
                (anti-spoofing).
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Developed a Temporal Fusion Transformer (TFT) pipeline for{" "}
                <a
                  href="https://www.lerevecraze.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  Le Reve
                </a>{" "}
                to forecast production quantity and sales over multiple
                horizons, with attention-based interpretability so planners
                could see which product, season, and store signals drove each
                prediction.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Built a virtual try-on for{" "}
                <a
                  href="https://www.lerevecraze.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="services__link"
                >
                  Le Reve
                </a>{" "}
                with CatVTON, a lightweight diffusion model, so customers could
                see garments on a person image without a heavy try-on stack.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Developed a chatbot with BERT and Bi-LSTM, and improved the REVE
                Chat dashboard frontend (React.js).
              </p>
            </li>
          </ul>
        </article>

        <article className="services__role">
          <div className="services__role-header">
            <a href="https://codelabfzc.com/" target="_blank" rel="noopener noreferrer">
              <img src={codelab} alt="Codelab FZC" className="company__img" />
            </a>
            <div className="services__role-heading">
              <h3 className="services__title">Codelab FZC</h3>
              <p className="services__role-title">Software Engineer</p>
              <span className="services__role-dates">Jun 2023 – Jan 2024</span>
            </div>
          </div>
          <ul className="services__list">
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Developed a 2D object-detection game and a Japanese typing game
                (players type sentences against a time limit) in Unity for
                Android and iOS.
              </p>
            </li>
            <li className="services__item">
              <i className="uil uil-check-circle services__item-icon"></i>
              <p className="services__info">
                Contributed to an admin panel, implementing CRUD operations in
                Laravel.
              </p>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default Services;
