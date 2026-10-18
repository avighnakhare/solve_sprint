from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path('/Users/avighnakhare/Downloads/solve_sprint-main')
OUT = ROOT / 'output/docx'
OUT.mkdir(parents=True, exist_ok=True)

def new_doc(short, title, subtitle):
    d = Document()
    sec = d.sections[0]
    sec.page_width = Inches(8.5); sec.page_height = Inches(11)
    sec.top_margin = sec.bottom_margin = Inches(.7)
    sec.left_margin = sec.right_margin = Inches(.8)
    sec.header_distance = sec.footer_distance = Inches(.28)
    for name in ['Normal', 'Title', 'Subtitle', 'Heading 1', 'Heading 2']:
        st = d.styles[name]
        st.font.name = 'Times New Roman'; st.font.color.rgb = RGBColor(0,0,0)
        st.element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'), 'Times New Roman')
    normal = d.styles['Normal']; normal.font.size = Pt(11)
    normal.paragraph_format.space_after = Pt(5)
    normal.paragraph_format.line_spacing = 1.06
    normal.paragraph_format.widow_control = True
    for name, size in [('Title',20), ('Subtitle',11), ('Heading 1',13), ('Heading 2',11.5)]:
        st = d.styles[name]; st.font.size = Pt(size)
        st.paragraph_format.space_after = Pt(6)
        st.paragraph_format.space_before = Pt(8 if name.startswith('Heading') else 0)
        st.paragraph_format.keep_with_next = True
    d.styles['Title'].font.bold = True
    d.styles['Subtitle'].font.italic = False
    for name in ['Heading 1','Heading 2']:
        d.styles[name].font.bold = True
    for border in d.styles.element.xpath('.//w:pBdr'):
        border.getparent().remove(border)
    hp=sec.header.paragraphs[0]
    hp.text='SolveSprint  '+short
    hp.runs[0].font.size=Pt(9)
    fp=sec.footer.paragraphs[0];fp.alignment=WD_ALIGN_PARAGRAPH.RIGHT
    r=fp.add_run('Review draft 17 October 2026   |   Page ');r.font.size=Pt(8.5)
    fld=OxmlElement('w:fldSimple');fld.set(qn('w:instr'),'PAGE');fp._p.append(fld)
    fp.add_run(' of ').font.size=Pt(8.5)
    fld=OxmlElement('w:fldSimple');fld.set(qn('w:instr'),'NUMPAGES');fp._p.append(fld)
    d.core_properties.title=title
    d.core_properties.subject=subtitle
    d.core_properties.author='SolveSprint'
    d.core_properties.keywords='Review draft; North Carolina; NC State; youth event'
    d.add_paragraph(title,'Title');d.add_paragraph(subtitle,'Subtitle')
    return d

def h(d, text): d.add_paragraph(text,'Heading 1')
def p(d, text, lead=None):
    x=d.add_paragraph()
    if lead: x.add_run(lead+' ').bold=True
    x.add_run(text)
    return x
def field(d, label, lines=1):
    x=d.add_paragraph();x.paragraph_format.space_after=Pt(7)
    x.paragraph_format.line_spacing=1.25
    x.add_run(label+' ').bold=True;x.add_run('_'*max(18,70-len(label)))
    for _ in range(lines-1): x.add_run('\n'+'_'*86)
    return x
def choice(d, text): return p(d,'[  ] '+text)
def page(d, title): d.add_page_break();h(d,title)
def table(d, headers, rows, widths):
    t=d.add_table(rows=1, cols=len(headers));t.autofit=False
    for i,(head,w) in enumerate(zip(headers,widths)):
        t.columns[i].width=Inches(w);t.rows[0].cells[i].width=Inches(w)
        t.rows[0].cells[i].text=head
    for vals in rows:
        cells=t.add_row().cells
        for i,(v,w) in enumerate(zip(vals,widths)):
            cells[i].width=Inches(w);cells[i].text=v
    for ri,row in enumerate(t.rows):
        trPr=row._tr.get_or_add_trPr()
        cant=OxmlElement('w:cantSplit');trPr.append(cant)
        if ri==0:
            repeat=OxmlElement('w:tblHeader');trPr.append(repeat)
        for c in row.cells:
            tcPr=c._tc.get_or_add_tcPr()
            borders=OxmlElement('w:tcBorders')
            for edge in ['top','left','bottom','right']:
                e=OxmlElement('w:'+edge);e.set(qn('w:val'),'single');e.set(qn('w:sz'),'4');e.set(qn('w:color'),'D9D9D9');borders.append(e)
            tcPr.append(borders)
            mar=OxmlElement('w:tcMar')
            for edge in ['top','left','bottom','right']:
                e=OxmlElement('w:'+edge);e.set(qn('w:w'),'75');e.set(qn('w:type'),'dxa');mar.append(e)
            tcPr.append(mar)
            if ri==0:
                sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'EDEDED');tcPr.append(sh)
            for para in c.paragraphs:
                para.paragraph_format.space_after=Pt(1)
                para.paragraph_format.line_spacing=1
                for r in para.runs:r.font.size=Pt(9.5);r.font.bold=(ri==0)
    d.add_paragraph().paragraph_format.space_after=Pt(0)
    return t

schedule=[
('10:00-10:15 AM','Welcome','Competition format and instructions'),
('10:15-10:25 AM','Teams','Team formation and preparation'),
('10:30 AM-12:00 PM','Business 1','90-minute challenge for every team'),
('12:00-12:30 PM','Judging 1 and lunch','Judges score Business 1 solutions'),
('12:30-2:00 PM','Business 2','90-minute challenge for every team'),
('2:00-2:30 PM','Judging 2','Judges score Business 2 solutions'),
('2:30-4:00 PM','Business 3','90-minute challenge for every team'),
('4:00-4:30 PM','Judging 3','Score Business 3 and add all three scores'),
('4:30-4:45 PM','Grand awards','Highest combined score wins'),
]

d=new_doc('Participant and Guardian Agreement','SolveSprint Participant and Guardian Agreement','Participation consent  Risk acknowledgment  Limited adult release  Version SS P01')
p(d,'Proposed form for University adoption. Not approved for signature or public registration. Complete every required field, resolve the supervision arrangement, attach the final Rules, and obtain University legal approval before issuing this form.', 'Review status')
h(d,'1 Parties and event details')
p(d,'This form is proposed for North Carolina State University, acting through the sponsoring unit below (University), and the individual participant identified on page 6 (Participant). If the Participant is under 18 on the Event date, a parent or legal guardian (Guardian) must also sign. SolveSprint is the Event name. Avighna Khare and Kavish Shah are student coordinators, not the contracting party or authorized University contract signers.')
field(d,'University sponsoring unit')
field(d,'Responsible adult program director and title')
field(d,'Director telephone and University email')
field(d,'Event date and campus building room and street address',2)
field(d,'Check in and release times and emergency meeting point',2)
field(d,'Rules title version and date supplied with this form')
p(d,'The anticipated Event is a single-day, in-person competition at NC State in Raleigh. All teams complete three different business challenges, 90 minutes per round, with judging after each. It includes classroom-style collaboration, nonhazardous demonstrations, presentations if required by the Rules, scheduled breaks, and awards. It does not authorize off-campus activities, overnight stays, transportation, hazardous fabrication, or access to real customer accounts or production systems.')
p(d,'Permission to use a venue does not, by itself, establish University operation, insurance coverage, or approval of this agreement. If another party will operate the Event, this form must be reissued with that party correctly identified. Participation is voluntary and subject to eligibility and space stated in the final Rules.')
field(d,'University form approval reference approver and approval date',2)

page(d,'2 Competition rules and event schedule')
p(d,'Every team competes in Business 1, Business 2, and Business 3. Teams do not select only one business or spend all three rounds refining one solution. Each round begins a new business challenge. A separate judging period follows each 90-minute round. Judges assess that round before the next begins; the final judging period precedes grand awards.')
table(d,['Tentative local time','Stage','Purpose'],schedule,[1.45,1.43,4.02])
p(d,'The schedule above is tentative, not a confirmed Event date or guaranteed duration. The five minutes between team formation and Round 1 are preparation time. The University must confirm the schedule and disclose material changes before participation. Business identities, challenge briefs, admission terms, and prize details remain unconfirmed until supplied in the final Event materials.')
p(d,'Grand total = Round 1 score + Round 2 score + Round 3 score. The eligible team with the highest total receives the grand award at the end. All three official round scores count; no additional round weighting, dropped score, undisclosed bonus, or random tie-break is permitted. The final Rules must disclose each round maximum, rubric, any rule-based penalties, merit-based tie-break sequence, submission deadline, permitted tools, team size, eligibility, and exact prize allocation before entry. Proposed team size is 2-4, subject to those Rules.')
p(d,'Participants must submit original or properly licensed contributions, identify outside assistance as the Rules require, follow time limits, and avoid plagiarism, impersonation, score interference, harassment, and unauthorized system access. Businesses and judges cannot change scoring standards privately for an individual team. A participant may promptly request correction of an arithmetic or recorded-score error through the adult director; an honest scoring judgment is not a promise of a particular outcome.')
p(d,'A prize cannot be conditioned on surrendering intellectual property, optional publicity permission, a purchase, employment, or a separate commercial arrangement. Any taxes and required reporting will be handled by the authorized award administrator, not through informal requests from student coordinators.')
field(d,'Admission fee write None if none and applicable refund terms',2)

page(d,'3 Supervision safety and emergency response')
p(d,'A Guardian must provide consent for every Participant under 18. Guardian consent and Guardian attendance are different requirements. The University must select and complete exactly one model below before this form is distributed. Neither a student coordinator nor a business representative becomes a custodial supervisor merely by attending.', 'Supervision arrangement')
choice(d,'Guardian remains onsite throughout. The Guardian retains direct responsibility for the named child, stays reachable, accompanies the child as instructed, and checks the child in and out. University staff continue to control Event activities and retain their legal duties. A Guardian attending for their own child is not an approved supervisor for other children.')
choice(d,'Approved University supervision. The adult director assumes the agreed Event supervision only between documented check-in and release. The University must first approve youth-program registration, adult staffing, screening, training, emergency procedures, and release arrangements. A business presenter or student coordinator cannot substitute for an approved adult supervisor.')
field(d,'Approved model responsible supervisors and supervision boundaries',2)
p(d,'Remain in the approved Event area; use equipment only as instructed; keep exits and cords clear; follow emergency directions; and tell the director about an injury, unsafe situation, harassment, or missing person. No alcohol, illegal drugs, weapons, abusive conduct, discriminatory harassment, or dangerous demonstrations are allowed. Business and volunteer contact with minors must remain visible and within approved program channels. No private mentoring, personal-vehicle rides, or secluded one-to-one meetings are authorized.')
p(d,'For an emergency, call 911 first when appropriate and alert the adult director. Staff may seek emergency assistance and provide relevant contact or health information to responders. A Guardian permits those response steps and will remain reachable. This permission is not a medical power of attorney, an appointment of a health-care agent, or blanket consent to nonemergency treatment. Licensed providers determine their lawful authority to treat; efforts to reach a Guardian must not delay urgent assistance.')
p(d,'Provide relevant allergies, emergency medication instructions, and accommodation needs through the University-approved confidential process. Do not send detailed medical records to a business or a student coordinator. The University must approve any medication assistance; ordinary volunteers do not receive authority to administer medication merely from this form. Families should discuss accessibility and dietary needs with the director. Food service does not guarantee an allergen-free environment.')
p(d,'The Guardian arranges travel to and from the Event. Release is only to an approved adult under the completed release instructions, unless the University expressly approves a written independent-departure arrangement. No Event transportation is included. Safety concerns or suspected abuse may be reported directly to authorities; no contract term restricts a lawful report or requires permission before reporting.')

page(d,'4 Risk acknowledgment and limited adult release')
p(d,'Ordinary risks include slips or trips around furniture and electrical leads, minor equipment mishaps, screen or repetitive-use strain, food allergy or illness, communicable illness, stress from timed competition, accidental loss of belongings, and inadvertent disclosure during a public presentation. Serious injury can occur in an emergency. The University must communicate any additional material risk before the affected activity. A Participant may stop and request help or an accommodation without this acknowledgment being treated as permission for unsafe conduct.')
p(d,'I understand the described activities and reasonably foreseeable risks and voluntarily consent to participation within that scope. This acknowledgment does not establish that every injury is an inherent risk, excuse unsafe supervision, or eliminate a duty imposed by law. No promise of accident insurance, medical reimbursement, or a risk-free setting is made. Insurance information, if any, must be separately confirmed by the University.', 'Participant and Guardian acknowledgment')
p(d,'The following release concerns only the signing adult\'s own claims. It does not release a minor Participant\'s claims. A minor\'s signature records understanding and behavioral assent; it is not represented as an irrevocable liability waiver or a guarantee of contractual capacity.', 'Important limit')
p(d,'Released Parties means the University and its trustees, officers, employees, and authorized Event volunteers, including the named student coordinators only while acting within their approved Event duties. Businesses, unidentified sponsors, and unrelated persons are not automatically Released Parties.')
p(d,'In consideration of permitted participation or attendance, I, the signing adult, release the Released Parties from my own claims for personal injury or property loss arising directly from the described Event activities, including claims caused by their ordinary negligence, but only to the extent this release is permitted by North Carolina law. If I sign as Guardian, this provision applies solely to claims belonging to me personally; it does not purport to waive the child\'s claims or another person\'s independent rights.', 'Adult release of ordinary negligence claims')
p(d,'This release excludes gross negligence, willful or wanton misconduct, intentional wrongdoing, abuse, sexual misconduct, unlawful discrimination, and rights or duties that applicable law does not permit to be waived. It does not cover activities outside the stated Event scope. It does not require me to defend or indemnify anyone, reimburse a claim brought by the child, waive mandatory reporting, or abandon any nonwaivable remedy. No person is released from a claim through a signature made without lawful authority.')
p(d,'I have read this section and had a reasonable opportunity to ask questions. I understand that, if enforceable, the adult release may prevent recovery on the ordinary-negligence claims it describes. It applies only if I separately sign below. Signing the general participation consent alone does not silently adopt it.')
field(d,'Adult release signer printed name and role adult participant or Guardian')
field(d,'Separate adult release signature and date')
field(d,'Any additional University approved minor release title and version or None')
p(d,'Any separately required University minor-release form must be supplied, reviewed, and signed on its own terms. This draft does not claim that a parental pre-injury waiver is universally enforceable or that one form guarantees protection from liability.')

page(d,'5 Student work privacy and optional publicity')
p(d,'Each contributor retains the intellectual property rights they actually hold in their original work, subject to pre-existing rights and applicable law. Neither participation nor winning transfers ownership to the University or a business. No Participant can assign a teammate\'s rights. Joint ownership is not decided by this form. Business briefs, brands, and third-party tools remain subject to their owners\' rights.', 'Student ownership')
p(d,'To the extent a Participant may lawfully authorize the use, the University may receive, copy, and share the submitted work with approved Event staff and designated business judges solely to run the competition, score entries, verify results, and address a timely rules complaint. This is a nonexclusive, royalty-free evaluation permission, not a commercial license. Access must be limited to those purposes. University record copies may be retained as law and the approved records schedule require. This permission does not authorize advertising, product deployment, model training, sale, or licensing of the work.')
p(d,'A business seeking to implement or commercialize student work must obtain a separate written agreement from the actual rights holders using a legally appropriate process, with Guardian involvement and legal review where a contributor is a minor. A Guardian\'s participation consent does not establish ownership of the child\'s work or authority to transfer every right.')
p(d,'Do not submit trade secrets, customer records, account credentials, protected health information, or confidential school or employer material. Event presentations may be visible to other attendees. Public disclosure can affect patent or trade-secret protection; obtain appropriate advice before disclosing a protectable invention. Use of AI or external services must follow the Rules and must not expose another person\'s private information.')
p(d,'The University may process contact, age/eligibility, Guardian authorization, attendance, team, submission, score, accommodation, and necessary emergency information for administration and safety, subject to its applicable notices and law. Businesses receive only the limited information needed for approved judging. No business may use student information for direct marketing. Records may be subject to lawful retention, disclosure, and public-records requirements; this form does not promise absolute secrecy or immediate deletion. The University must supply the collection notice and records contact below before signature.')
field(d,'University privacy notice version and records contact')
p(d,'Participation and scoring do not depend on the permissions below. For a minor, both the Participant and Guardian must agree; the more restrictive choice controls. No box selected means no permission for that use. The University must complete the end date and explain intended channels before seeking a Yes.', 'Separate optional choices')
field(d,'Publicity end date and approved University controlled channels',2)
p(d,'Identifiable photographs or audio/video for an Event recap:  [  ] Yes  [  ] No')
p(d,'Public identification by first name and team name only:  [  ] Yes  [  ] No')
p(d,'Public display of excerpts of my submitted work with credit:  [  ] Yes  [  ] No')
p(d,'These choices do not authorize commercial endorsements, paid advertising, business reuse, disclosure of health/contact details, or alteration that materially misrepresents a person or their work. Future optional use may be withdrawn by contacting the director. Prior lawful distributions and legally required records may remain; reasonable removal from University-controlled future publicity will be arranged. Each teammate must separately approve any use of their image or rights.')

page(d,'6 Signatures emergency contacts and administration')
p(d,'North Carolina law and mandatory jurisdiction apply, including the Industrial Commission where the State Tort Claims Act requires. No State indemnity, expansion of University authority, implied immunity waiver, mandatory arbitration, class-action waiver, or shorter limitations period is created.')
p(d,'This form, completed Event Details, identified final Rules, and express optional choices cover this Event only, without incorporating unfinished website terms. No employment, admission, academic credit, or commercial engagement is promised. Material changes require informed agreement where legally necessary; emergency safety directions may be immediate. Severing an invalid term cannot expand a release.')
p(d,'Use an agreed University-approved electronic-signature process or approved paper process. Retain the exact version, identity/authority verification, separate choices, and signing record; provide a complete signed copy. An interest-form submission or typed name alone is not verified Guardian consent. Offer paper signing unless a different lawful University process is approved.')
field(d,'Participant full name age on Event date and team name',2)
field(d,'Participant contact email or approved Guardian contact',2)
p(d,'I understand the three challenges, competition rules, conduct expectations, and rights stated here. If under 18, I assent to participation; I do not claim to sign an enforceable release of my own injury claims. If 18 or older, I agree for myself. Optional permissions are only those expressly chosen on page 5.')
field(d,'Participant signature and date',2)
field(d,'Guardian full name relationship and telephone',2)
field(d,'Guardian email and alternate emergency adult telephone',2)
p(d,'I am the parent or legal guardian with authority to give this consent. I have received the completed Event and supervision details and final Rules, permit the named minor to participate, and agree to my own obligations stated here. My signature is not a blanket release of the child\'s claims, an indemnity for those claims, or a transfer of the child\'s intellectual property. Any adult release must be separately signed on page 4.')
field(d,'Guardian signature and date required for Participant under 18',2)
field(d,'Authorized release adult names or approved independent departure',2)
field(d,'Confidential health or accommodation form reference not diagnoses')
field(d,'University verification official date and consent record identifier')
p(d,'Administrative checks: University-approved form and Rules supplied; supervision model selected; Guardian authority/identity verified through the approved process; emergency contacts and release instructions recorded; optional choices preserved separately; copy provided; additional University forms completed if required. No incomplete form is an admission authorization.')
d.save(OUT/'SolveSprint_Participant_and_Guardian_Agreement.docx')

d=new_doc('Business Participation Agreement','SolveSprint Business Participation Agreement','Challenge contribution  Judging duties  Student protections  Version SS B01')
p(d,'Proposed agreement for University adoption. Not approved for signature. Complete the University identity and approval fields, Business identity, challenge annex, financial commitments, insurance requirements, and final Rules before execution. This form does not itself authorize use of University facilities or work with minors.', 'Review status')
h(d,'1 Parties authority and scope')
p(d,'This agreement is between North Carolina State University, acting through the sponsoring unit below (University), and the business identified below (Business). SolveSprint is the Event name. The Business signer must be at least 18 and have actual authority to bind the named Business. If the signer is participating personally, identify that individual as the Business party; a trading name alone is not a substitute for the responsible legal person.')
field(d,'University sponsoring unit')
field(d,'University authorized signer title and authority reference')
field(d,'University adult program director telephone and official email',2)
field(d,'Business full legal name and business address',2)
field(d,'Business authorized signer title and notice email')
field(d,'Event date campus building room and street address',2)
p(d,'The University must confirm that it is the actual Event operator and obtain its required approvals before using this agreement. Hosting permission alone does not adopt this agreement. Avighna Khare and Kavish Shah are student coordinators. They do not sign for the University, personally guarantee commitments, approve insurance exceptions, or authorize child supervision. If another operator is responsible, the agreement must be reissued with the correct party.')
p(d,'In exchange for the Business\'s approved challenge, attendance, and commitments, the University permits the Business to participate on the terms below. The Business is one of three challenge contributors, not the employer, purchaser, or owner of student work. No partnership, agency, joint venture, exclusivity, internship, or promise of a completed commercial solution is created. The University controls Event operations and may withhold access until requirements are met.')
field(d,'Final Rules title version and date')
field(d,'Effective date and University approval reference')

page(d,'2 Competition structure scoring and judging duties')
p(d,'Every team competes in all three business challenges. The Business supplies the challenge for one assigned 90-minute round. These are three separate challenges, not stages of development of a single solution. Each round is followed by a distinct period for judges to review and score that round. Grand awards occur only after the third round has been scored.')
table(d,['Tentative local time','Stage','Activity and scoring'],schedule,[1.45,1.43,4.02])
p(d,'Grand total = Round 1 score + Round 2 score + Round 3 score. All three official round scores count without additional round weighting or a dropped score. The highest eligible combined total wins the grand award. The final Rules must identify the scoring scale, maxima, criteria, rule-based penalties, disqualification rules, merit-based tie-break sequence, and error-review process before competition. The Business cannot add a private bonus, substitute a winner, promise an additional award, use a random tie-break, or require a purchase, publicity consent, or intellectual property transfer as a condition of a score or prize.')
p(d,'Before the Event, the Business must supply a final brief, any necessary reference data, deliverable requirements, and a representative able to answer consistent clarification questions. University approval is required before the brief is shown to students. Material clarifications must be made available fairly to all teams in the affected round. No student receives advance answers or undisclosed private coaching.')
p(d,'Only designated judges may score. Each judge must disclose relevant conflicts, including family, employment, investment, or close personal relationships with entrants, and follow the University\'s recusal and replacement procedure. No representative may grade a conflicted entry unless the approved Rules expressly resolve that conflict. Scoring must use the published rubric, be recorded for each team and each business, and be delivered within the scheduled judging period. Review time is for actual grading, not merely a mentoring session.')
p(d,'The University controls result verification and announcement. Correct arithmetic or transcription errors through the stated process, retain the score record as required, and do not change criteria after seeing submissions. If all three rounds cannot be completed and scored fairly, apply a previously published lawful contingency or pause/cancel the overall award; do not invent an undisclosed aggregation method after the fact.')

page(d,'3 Challenge materials and safe participation')
p(d,'The Business must provide a truthful, specific, age-appropriate problem that can reasonably be addressed in 90 minutes using the permitted tools. It must identify constraints, expected output, what information is supplied, and any costs or access limits. The University may require revisions, decline a brief, or stop a demonstration that creates an unreasonable risk. The approved challenge annex on page 7 is part of this agreement.')
p(d,'The Business represents that it has authority to share its brief, brand assets, and reference materials and to permit the uses expressly described here. Materials must not infringe third-party rights or breach another confidentiality duty. The Business must remove or irreversibly de-identify real personal/customer data and use synthetic data where practical. Do not provide passwords, financial account details, patient or student records, regulated technical information, or trade secrets that are unsuitable for a student competition.')
p(d,'Challenges must not ask students to enter restricted areas, handle hazardous materials, contact customers or strangers, operate real business systems, test security without lawful authorization, make purchases, sign up for credit, or provide regulated professional advice. No off-campus visit, vehicle transport, physical labor, medical activity, or human-subject experiment is authorized. Any different activity requires separate University approval, risk review, and informed permissions before it occurs.')
p(d,'Business representatives must be identified and approved before attending. Onsite business representatives must be at least 18; any exception requires a separately approved youth participation arrangement. They must follow check-in, badge, access, emergency, accessibility, and reasonable University directions. A representative\'s assignment as a speaker, judge, mentor, or supervisor must be stated in advance. One role does not imply permission for another.')
p(d,'The University determines which personnel fall within applicable youth-program requirements. Business personnel whose role requires screening or training must complete it before that work, through an approved process. A limited guest speaker must stay within the specifically approved accompanied role. The Business must certify completion as requested without circulating unnecessary criminal-history records. Approval must not be inferred from this contract or from a promise that checks will be done later.')
p(d,'No business representative may have secluded one-to-one contact with a minor, use personal text/social accounts for private contact, transport a minor in a personal vehicle, engage in abusive or sexual conduct, supply prohibited substances, or make an undisclosed private arrangement. Use designated program channels and visible approved spaces. Student coordinators and teen volunteers do not count as adult supervisors. The Business does not obtain custodial authority by attending, regardless of whether Guardians remain onsite.')
p(d,'Report urgent danger through 911 and the University adult director. Make direct statutory reports to the proper authorities when required; notifying an organizer is not a substitute. Nothing here requires prior approval to report suspected abuse or other unlawful conduct, suppresses evidence, or permits retaliation against a reporter. The University may remove a representative immediately for safety while preserving any required fair review.')

page(d,'4 Student work and permitted business access')
p(d,'Students retain the intellectual property rights they actually hold in their contributions, subject to applicable law and pre-existing third-party rights. The competition does not create a work-made-for-hire or automatically assign anything to the Business. A team captain, student coordinator, or Guardian cannot transfer another person\'s rights merely by signing an Event form. Ownership among collaborators must be established separately where needed.')
p(d,'The Business may view and, only as specifically authorized by the University and rights holders, retain controlled copies of entries to evaluate the assigned challenge, complete scoring, and resolve a timely competition complaint. No exclusive, perpetual, transferable, sublicensable, or commercial license is granted. This access is conditioned on the University having obtained the limited evaluation permission it needs and on the Business observing access and retention instructions.')
p(d,'Without a separate written agreement with all necessary rights holders, the Business must not implement or deploy student deliverables; sell, license, publish, distribute, or advertise them; use them in product development or model training; seek ownership based merely on the brief or feedback; or require a student to grant a first-refusal or exclusive negotiation right. This restriction does not purport to create copyright in facts or abstract ideas, remove lawful third-party rights, or prohibit independently developed material that the Business can substantiate without misusing student submissions.')
p(d,'Any later commercial discussion is separate from judging and requires a University-approved contact process, Guardian involvement for minors, and competent legal review of capacity and intellectual property ownership. The Business must not seek signatures, direct offers, bank details, tax identifiers, employment commitments, or payment arrangements from students during the Event. No score or award may depend on agreeing to a later deal.')
p(d,'The Business retains its pre-existing rights in its own materials. It grants the University a nonexclusive, royalty-free permission to reproduce and display the approved brief and approved brand assets for Event preparation, participant access, judging, and accurately identifying the Business\'s participation. Permission for new promotional use ends 30 days after the Event unless otherwise agreed; lawful record and historical copies may remain. Student permission to use supplied materials is limited to the challenge and an approved educational portfolio use stated in the annex, with no implied commercial brand license.')
p(d,'The Event is not a confidential product-development engagement. The Business must not disclose secrets in a brief or rely on a student NDA. Nonpublic submissions and student information received through restricted judging access must be safeguarded and used only for evaluation, subject to lawful disclosure obligations. North Carolina public-records law may apply to University records; the University cannot promise blanket confidentiality or disregard a lawful request. A confidentiality label alone does not guarantee protection.')
p(d,'No University or student name, mark, likeness, quote, or submission may be used as a business endorsement. University marks require separate permission from the authorized University office. Student publicity requires the specific separate permissions applicable to that person and material. Event participation does not supply either permission.')

page(d,'5 Information security financial commitments and prizes')
p(d,'Collect no student contact lists or health, identity, financial, or Guardian records. Use team identifiers and only the minimum details supplied for approved judging. No sales follow-up, recruiting messages, advertising audience, data sale, profiling, or model training is permitted from Event information. Questions or approved future contacts must go through the adult University contact and applicable Guardian process.')
p(d,'Protect permitted information with access limited to authorized representatives, appropriately secured accounts and devices, and no public links or consumer AI uploads. Do not permit unapproved subcontractors or outside reviewers. Report suspected loss, unauthorized disclosure, or security compromise to the University contact without undue delay and no later than 24 hours after discovery. Preserve evidence and cooperate with response. The University coordinates notices unless law independently requires the Business to act; no provision delays a statutory report or emergency response.')
p(d,'Return or delete controlled judging copies and personal information within 30 days after the Event unless the University documents a shorter instruction or a legally required retention/active complaint requires a restricted hold. Preserve required score records through the University\'s process. Identify any retained legally required copies, limit their use, and confirm deletion on request. Routine backups must remain restricted and follow approved deletion/expiration arrangements, not become a new use right.')
p(d,'Only financial commitments expressly completed in the annex and accepted by the University are binding. Mark None rather than leaving a commitment ambiguous. A Business representative or student coordinator cannot orally add fees, reimbursements, purchases, or prize promises. University payment obligations, if any, require authorized written approval and lawful funding. Student coordinators provide no personal payment guarantee.')
p(d,'Any prize contribution must state exact property or cash, value, quantity, recipient method, delivery date, responsible payer, and restrictions. It supports the overall grand award based on the sum of all three round scores; the Business does not select a separate winner under this agreement. Deliver committed funds or items to the authorized University administrator under the agreed process. Do not condition delivery on product use, student publicity, rights transfers, or employment. Do not announce an unconfirmed prize.')
p(d,'The final Rules must disclose team prize allocation, any eligibility verification, deadline to claim, treatment of unavailable prizes, and lawful tax reporting/withholding. Sensitive tax documentation must go only to the authorized payer through its secure process, with appropriate Guardian involvement. The agreement makes no tax-exemption or charitable-deduction representation. A contribution is not automatically a donation receipt or deductible gift.')
p(d,'Students provide educational competition entries, not commissioned professional deliverables. The University does not guarantee commercial fitness, accuracy, novelty, profitability, regulatory compliance, noninfringement of every student contribution, or the number or quality of entries. The Business must independently validate any later lawfully licensed implementation. This provision is not a waiver of the Business\'s own express obligations or of nonwaivable rights.')

page(d,'6 Liability insurance changes and legal terms')
p(d,'The Business is responsible for its own personnel, approved equipment, expenses, and negligent or wrongful acts. Required insurance, limits, endorsements, proof, and any written exception must be specified by the University in the annex before access. The Business must maintain legally required coverage, including workers\' compensation where applicable. A certificate alone does not amend an insurance policy or establish that student coordinators or the Business are University-insured. The University makes no coverage promise by permitting participation.')
p(d,'To the extent permitted by law, the Business will indemnify the University and its officers, employees, and authorized Event volunteers against third-party claims and reasonable resulting losses to the extent caused by the Business\'s or its representatives\' negligence, willful misconduct, material breach of this agreement, or infringement by Business-supplied materials. This does not shift liability for another party\'s independent negligence, gross negligence, intentional misconduct, or a claim for which indemnification is unlawful. Student-origin work is not automatically Business-supplied material.')
p(d,'The University will provide reasonably prompt claim notice, subject to law and circumstances; failure to give prompt notice reduces an obligation only to the extent of material prejudice. The University and the State retain legally required control of their defense, counsel selection, and settlements. The Business must cooperate and fund only obligations lawfully due under this section; it cannot admit liability for the State or settle a claim affecting the State without its authorized written consent. No reciprocal University indemnity, State guarantee, or unrestricted advance defense obligation is promised.')
p(d,'The Business may request withdrawal by prompt written notice. Financial, prize, intellectual property, data, and accrued obligations do not disappear on withdrawal. The University may suspend or terminate access for safety, unauthorized contact, rights misuse, nonpayment of an express commitment, or rules violations; it may allow a reasonable cure when safe and feasible. It may cancel or reschedule for an emergency or circumstances beyond reasonable control. Financial consequences follow the completed annex, not an unstated forfeiture.')
p(d,'No material change to a challenge, score, prize, or participant right may be made privately or retroactively. Notify the University immediately of a personnel, brief, insurance, or funding change. University-approved changes must be communicated fairly to affected entrants, and replacement consent must be obtained when required. If a round cannot be completed fairly, follow the prepublished contingency; participation cannot be described as three scored rounds if fewer were actually held.')
p(d,'North Carolina law governs, subject to mandatory law. Claims must be brought in the forum required by applicable law, including the North Carolina Industrial Commission when the State Tort Claims Act applies. No immunity, statutory defense, State fiscal protection, or jurisdictional limitation is waived by implication. No arbitration, attorney-fee shifting beyond law or an express lawful indemnity, jury waiver, or shortened limitations period is created.')
p(d,'This agreement and its completed annexes are the entire agreement for this Business\'s Event participation; no unfinished website terms are incorporated. The Rules govern scoring and the approved University youth procedures govern safety, without expanding student rights grants. An amendment or assignment requires authorized written acceptance. Electronic signatures may be used by agreement in an approved process, with a complete copy retained. Sever an invalid provision only to the extent the remainder can lawfully operate. Data restrictions, accrued payments, rights limitations, lawful records duties, and applicable indemnity survive termination.')

page(d,'7 Required business annex and signatures')
p(d,'Complete this annex before signing. Use None where no obligation is intended. Attach identified supporting pages rather than writing an unspecified future commitment. Any scoring or safety term affecting students must also appear in the University-approved participant materials.')
field(d,'Assigned round select one Business 1 Business 2 or Business 3')
field(d,'Business challenge title and approved brief version')
field(d,'Problem objective constraints and required round deliverable',2)
field(d,'Approved reference materials datasets and permissions',2)
field(d,'Permitted educational portfolio use of Business materials or None',2)
field(d,'Named representatives roles and University access approval',2)
field(d,'Named judges conflicts recusal arrangements and rubric reference',2)
field(d,'Financial contribution fee or reimbursement amount or None',2)
field(d,'Prize item cash value quantity payer delivery and team allocation or None',2)
field(d,'Insurance types limits endorsements proof deadline or written exception',2)
field(d,'Withdrawal cancellation and financial consequences',2)
field(d,'University privacy security and safeguarding contact')
p(d,'By signing, each signer confirms actual authority for their named party and receipt of this complete agreement, annex, and identified Rules. Student coordinators are not signatories and do not personally guarantee either party\'s obligations. Performance may begin only after University acceptance and required operational approvals.')
field(d,'Business authorized signature printed name title and date',2)
field(d,'University authorized signature printed name title and date',2)
field(d,'University youth program risk and legal approval references',2)
d.save(OUT/'SolveSprint_Business_Participation_Agreement.docx')
print('Created two editable review drafts.')
