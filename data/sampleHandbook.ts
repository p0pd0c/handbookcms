import { Handbook } from '@/types/handbook';

export const sampleHandbook: Handbook = {
  id: 'rbm-27e',
  title: 'Ranger Basic Module',
  version: '27E',
  created: '2025-02-01',
  updated: '2025-02-25',
  pages: [
    // Cover Page
    {
      type: 'cover',
      id: 'cover',
      title: 'RANGER BASIC MODULE',
      subtitle: 'R B M II',
      description: 'VERIFIED CURRENT FEB 2025',
      badge: 'RANGER',
      footer: 'TACTICAL HANDBOOK | UNIT LEADER | SMALL',
      code: 'RBM27 | X-XXX',
      publisher: 'THULS ∞',
      note: 'MODULAR SERVICE SYSTEM',
    },

    // Table of Contents
    {
      type: 'toc',
      id: 'toc',
      title: 'TABLE OF CONTENTS',
      items: [
        { id: 'situation', title: 'SITUATION', page: 25, level: 0 },
        { id: 'operations', title: 'OPERATIONS PROCESS', page: 30, level: 0 },
        { id: 'frago', title: 'FRAGMENTARY ORDERS', page: 33, level: 0 },
        { id: 'indirect-fire', title: 'INDIRECT FIRE W/PAS "LAKES"', page: 35, level: 0 },
        { id: 'call-for-fire', title: 'CALL FOR FIRE (CFF)', page: 36, level: 0 },
        { id: 'game-plan', title: 'GAME PLAN & CAB S-LINE BRIEF', page: 41, level: 0 },
        { id: 'cca-fw', title: 'CCA FW P-LINE', page: 43, level: 0 },
        { id: 'actions-contact', title: 'ACTIONS ON CONTACT', page: 45, level: 0 },
        { id: 'salute', title: 'SALUTE REPORT', page: 45, level: 1 },
        { id: 'infantry-guide', title: 'INFANTRY QUICK GUIDE', page: 50, level: 0 },
        { id: 'pci', title: 'PCI GUIDELINES', page: 51, level: 0 },
        { id: 'guard-standard', title: 'GUARD STANDARD REQUIREMENTS', page: 52, level: 0 },
        { id: 'hand-grenade', title: 'HAND GRENADE TABLE', page: 30, level: 0 },
        { id: 'landing-zone', title: 'LANDING ZONE BRIEF', page: 50, level: 0 },
        { id: 'machine-gunner', title: 'MACHINE GUNNER\'S REFERENCE', page: 31, level: 0 },
        { id: 'medevac', title: 'MEDEVAC / CASEVAC BRIEF', page: 51, level: 0 },
      ],
      references: [
        'ADRP 1-02 2015',
        'FM 3-21.8 2007 / MCWP 3-11.2',
        'FM 3-05.70 5/17 MAY 2017 - APPROVED',
        'FM 3-29.06 2006 & MCRP 3-01C 2018',
        'JUNE 2018',
      ],
      resources: {
        title: 'MISSION INFORMATION RESOURCES',
        web: 'm-rr.com • rbm@m-rr.com',
      },
    },

    // TLP Page
    {
      type: 'content',
      id: 'tlp',
      title: 'TLP',
      subtitle: 'TROOP LEADING PROCEDURES',
      badge: '∞',
      pageNumber: 1,
      content: {
        sections: [
          {
            type: 'steps',
            steps: [
              {
                number: '1',
                title: 'RECEIVE THE MISSION',
                content:
                  'The leader may receive the mission in a warning order, an operation order (OPORD), or a fragmentary order (FRAGO). He immediately begins to analyze it using the factors of METT-TC. He allocates available time for his own planning and for issuing his OPORD. The remaining two thirds is for subordinates to plan and prepare for the operation. Leaders always allow ample time for subordinates to prepare such as available daylight and travel time to and from orders and rehearsals.',
              },
              {
                number: '2',
                title: 'ISSUE A WARNING ORDER',
                content:
                  'The leader provides enough information to begin preparation as soon as possible. As a minimum, a warning order contains the type of operation, general location, initial timeline, and tasks to subordinate units.',
                substeps: [
                  {
                    number: '2a',
                    title: 'Initial Notification',
                    content: 'Alert subordinate leaders of the upcoming mission',
                  },
                  {
                    number: '2b',
                    title: 'Provide Details',
                    content: 'Share known information about the operation',
                  },
                ],
              },
              {
                number: '3',
                title: 'MAKE A TENTATIVE PLAN',
                content:
                  'The leader develops a tentative plan by analyzing the mission and applying the factors of METT-TC. He uses the reverse planning process to ensure that he can support the higher commander\'s timeline.',
              },
            ],
          },
        ],
      },
    },

    // OPORD Format Page
    {
      type: 'content',
      id: 'opord',
      title: 'OPORD FORMAT',
      subtitle: 'OPERATIONS ORDER STRUCTURE',
      badge: '∞',
      pageNumber: 2,
      content: {
        sections: [
          {
            type: 'text',
            content:
              'Plans and orders normally contain a code name and are numbered consecutively within a calendar year. The heading of plans and orders includes the classification, copy number, issuing headquarters, place of issue, date-time group of signature, and message reference number.',
          },
          {
            type: 'subsection',
            title: 'TASK ORGANIZATION',
            content:
              'You may show task organization in one of two places: just above paragraph 1, or in an annex, if the task organization is long or complex.',
          },
          {
            type: 'list',
            title: 'OPORD PARAGRAPHS',
            items: [
              {
                text: 'Situation - Provides information essential to subordinate leaders\' understanding of the current situation',
                subitems: [
                  'Enemy Forces',
                  'Friendly Forces',
                  'Attachments and Detachments',
                ],
              },
              {
                text: 'Mission - A clear, concise statement of the task and purpose',
              },
              {
                text: 'Execution - Commander\'s intent and concept of operations',
                subitems: [
                  'Commander\'s Intent',
                  'Concept of the Operation',
                  'Tasks to Subordinate Units',
                  'Coordinating Instructions',
                ],
              },
              {
                text: 'Sustainment - Logistics and personnel services support',
              },
              {
                text: 'Command and Signal - Command and signal instructions',
              },
            ],
          },
        ],
      },
    },

    // Tasks to Subordinate Units
    {
      type: 'content',
      id: 'subordinate-tasks',
      title: 'TASKS TO SUBORDINATE UNITS',
      pageNumber: 3,
      content: {
        sections: [
          {
            type: 'text',
            title: 'PURPOSE',
            content:
              'Clearly state the missions or tasks for each subordinate unit that reports directly to the headquarters issuing the order. List the units in the task organization, including reserves. Use a separate subparagraph for each subordinate unit.',
          },
          {
            type: 'subsection',
            title: 'GUIDANCE',
            content:
              'State each task, nested to the mission or concept. Using the doctrinal term "mission" instead of "task" adds clarity in communicating to subordinates the specific responsibilities of their subordinate squads to provide any of the following:',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Special teams (reconnaissance and security, assault, support, aid and litter, EPW and search, demolitions and mines)',
              },
              { text: 'Machineguns' },
              { text: 'Grenade launchers' },
              { text: 'Indirect fire' },
              { text: 'Antiarmor teams' },
            ],
          },
          {
            type: 'subsection',
            title: 'COORDINATING INSTRUCTIONS',
            content:
              'This is always the last subparagraph under paragraph 3. It contains information applicable to two or more subordinate units.',
          },
        ],
      },
    },

    // Hand Grenade Table
    {
      type: 'content',
      id: 'hand-grenade',
      title: 'HAND GRENADE TABLE',
      pageNumber: 30,
      content: {
        sections: [
          {
            type: 'table',
            title: 'GRENADE SPECIFICATIONS',
            table: {
              headers: ['Type', 'Weight', 'Casualty Radius', 'Fuse Time'],
              rows: [
                {
                  Type: 'M67 Fragmentation',
                  Weight: '14 oz',
                  'Casualty Radius': '15 meters',
                  'Fuse Time': '4-5 sec',
                },
                {
                  Type: 'M18 Smoke (Colored)',
                  Weight: '19 oz',
                  'Casualty Radius': 'N/A',
                  'Fuse Time': '50-90 sec',
                },
                {
                  Type: 'AN-M8HC Smoke (White)',
                  Weight: '24 oz',
                  'Casualty Radius': 'N/A',
                  'Fuse Time': '105-150 sec',
                },
                {
                  Type: 'M84 Stun',
                  Weight: '15.5 oz',
                  'Casualty Radius': '5 meters',
                  'Fuse Time': '1.5 sec',
                },
              ],
            },
          },
          {
            type: 'subsection',
            title: 'EMPLOYMENT CONSIDERATIONS',
            content:
              'Ensure proper arm and throw techniques are used. Account for environmental factors such as wind when employing smoke grenades. Always announce "FRAG OUT" when throwing fragmentation grenades.',
          },
        ],
      },
    },

    // SITUATION Page
    {
      type: 'content',
      id: 'situation',
      title: 'SITUATION',
      subtitle: 'SITUATIONAL AWARENESS & ANALYSIS',
      badge: 'S',
      pageNumber: 25,
      content: {
        sections: [
          {
            type: 'text',
            title: 'SITUATION OVERVIEW',
            content: 'Situation assessment is the foundation of all military operations. Leaders must continuously evaluate the operational environment to make informed decisions and adapt to changing conditions.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: '1',
                title: 'GATHER INFORMATION',
                content: 'Collect data from all available sources including intelligence reports, reconnaissance, and direct observation.',
              },
              {
                number: '2',
                title: 'ANALYZE THE ENVIRONMENT',
                content: 'Evaluate terrain, weather, enemy capabilities, friendly forces, and civilian considerations.',
              },
              {
                number: '3',
                title: 'ASSESS THREATS',
                content: 'Identify potential enemy courses of action and vulnerabilities in friendly operations.',
              },
              {
                number: '4',
                title: 'DEVELOP RESPONSES',
                content: 'Create contingency plans and prepare reactions to likely scenarios.',
              },
            ],
          },
          {
            type: 'list',
            title: 'KEY ASSESSMENT FACTORS',
            items: [
              { text: 'Enemy strength, disposition, and likely courses of action' },
              { text: 'Terrain and weather effects on operations' },
              { text: 'Friendly force capabilities and limitations' },
              { text: 'Time and space factors affecting the mission' },
              { text: 'Civilian population and infrastructure considerations' },
            ],
          },
        ],
      },
    },

    // OPERATIONS PROCESS Page
    {
      type: 'content',
      id: 'operations',
      title: 'OPERATIONS PROCESS',
      subtitle: 'PLANNING, PREPARATION, EXECUTION, ASSESSMENT',
      badge: 'OPS',
      pageNumber: 30,
      content: {
        sections: [
          {
            type: 'text',
            content: 'The operations process consists of four major activities: planning, preparation, execution, and assessment. These activities are conducted continuously and simultaneously throughout an operation.',
          },
          {
            type: 'steps',
            steps: [
              {
                number: '1',
                title: 'PLANNING',
                content: 'Understand the situation, develop courses of action, and select the best course of action.',
                substeps: [
                  {
                    number: '1a',
                    title: 'Mission Analysis',
                    content: 'Analyze the mission using METT-TC factors',
                  },
                  {
                    number: '1b',
                    title: 'Course of Action Development',
                    content: 'Develop 2-3 viable courses of action',
                  },
                  {
                    number: '1c',
                    title: 'Decision',
                    content: 'Select the best course of action',
                  },
                ],
              },
              {
                number: '2',
                title: 'PREPARATION',
                content: 'Activities to improve the ability to execute an operation, including plan refinement, rehearsals, and positioning forces.',
              },
              {
                number: '3',
                title: 'EXECUTION',
                content: 'Putting a plan into action by applying combat power to accomplish the mission.',
              },
              {
                number: '4',
                title: 'ASSESSMENT',
                content: 'Continuous monitoring of the current situation to determine progress toward mission accomplishment.',
              },
            ],
          },
        ],
      },
    },

    // FRAGMENTARY ORDERS Page
    {
      type: 'content',
      id: 'frago',
      title: 'FRAGMENTARY ORDERS',
      subtitle: 'MISSION UPDATES & MODIFICATIONS',
      badge: 'FRAGO',
      pageNumber: 33,
      content: {
        sections: [
          {
            type: 'text',
            content: 'A fragmentary order (FRAGO) is used to communicate changes to existing orders or to issue supplemental instructions. FRAGOs are essential for adapting to changing tactical situations.',
          },
          {
            type: 'steps',
            title: 'FRAGO ELEMENTS',
            steps: [
              {
                number: '1',
                title: 'SITUATION UPDATE',
                content: 'Provide current enemy and friendly situation as it affects the unit.',
              },
              {
                number: '2',
                title: 'MISSION CHANGES',
                content: 'State any modifications to the original mission or new tasks assigned.',
              },
              {
                number: '3',
                title: 'EXECUTION GUIDANCE',
                content: 'Specify changes to the concept of operations, task organization, or coordinating instructions.',
              },
              {
                number: '4',
                title: 'LOGISTICS UPDATES',
                content: 'Address any changes to sustainment or administrative instructions.',
              },
              {
                number: '5',
                title: 'COMMAND AND SIGNAL',
                content: 'Provide updated communication procedures or command relationships.',
              },
            ],
          },
          {
            type: 'list',
            title: 'FRAGO DELIVERY METHODS',
            items: [
              { text: 'Radio transmission (most common in tactical situations)' },
              { text: 'Written message or digital transmission' },
              { text: 'Face-to-face briefing when time and situation permit' },
              { text: 'Visual signals in noise and light discipline conditions' },
            ],
          },
        ],
      },
    },

    // INDIRECT FIRE Page
    {
      type: 'content',
      id: 'indirect-fire',
      title: 'INDIRECT FIRE W/PAS "LAKES"',
      subtitle: 'FIRE SUPPORT COORDINATION',
      badge: 'IDF',
      pageNumber: 35,
      content: {
        sections: [
          {
            type: 'text',
            content: 'The PAS "LAKES" method provides a systematic approach to requesting and coordinating indirect fire support. This method ensures accurate and effective fire missions while maintaining safety.',
          },
          {
            type: 'steps',
            title: 'PAS "LAKES" PROCEDURES',
            steps: [
              {
                number: 'P',
                title: 'POSITION',
                content: 'Identify and report your location using grid coordinates or terrain reference.',
              },
              {
                number: 'A',
                title: 'AZIMUTH',
                content: 'Determine direction to target in mils or degrees from your position.',
              },
              {
                number: 'S',
                title: 'SHIFT',
                content: 'Provide distance to target and any lateral adjustments needed.',
              },
              {
                number: 'L',
                title: 'LOCATION',
                content: 'Specify target location using grid coordinates or reference points.',
              },
              {
                number: 'A',
                title: 'AMMUNITION',
                content: 'Request specific type and amount of ammunition for the mission.',
              },
              {
                number: 'K',
                title: 'KILLZONE',
                content: 'Define the target area and desired effects on target.',
              },
              {
                number: 'E',
                title: 'EFFECTS',
                content: 'Specify mission purpose: suppression, neutralization, or destruction.',
              },
              {
                number: 'S',
                title: 'SAFETY',
                content: 'Establish safety measures including friendly positions and no-fire areas.',
              },
            ],
          },
        ],
      },
    },

    // CALL FOR FIRE Page
    {
      type: 'content',
      id: 'call-for-fire',
      title: 'CALL FOR FIRE (CFF)',
      subtitle: 'FIRE MISSION PROCEDURES',
      badge: 'CFF',
      pageNumber: 36,
      content: {
        sections: [
          {
            type: 'text',
            content: 'The Call for Fire is a concise message prepared by the observer to request fire support. It contains essential information needed by the Fire Direction Center to engage the target effectively.',
          },
          {
            type: 'steps',
            title: 'CFF FORMAT',
            steps: [
              {
                number: '1',
                title: 'OBSERVER IDENTIFICATION',
                content: 'State your call sign and request for fire mission.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"EAGLE 6, THIS IS HAWK 2, FIRE MISSION, OVER."',
                  },
                ],
              },
              {
                number: '2',
                title: 'TARGET LOCATION',
                content: 'Provide grid coordinates, bearing and distance, or shift from known point.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"GRID 123456, OVER."',
                  },
                ],
              },
              {
                number: '3',
                title: 'TARGET DESCRIPTION',
                content: 'Describe target type, activity, size, and protection level.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"INFANTRY SQUAD IN OPEN, OVER."',
                  },
                ],
              },
              {
                number: '4',
                title: 'METHOD OF ENGAGEMENT',
                content: 'Specify ammunition type, fuze setting, and distribution.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"HE, QUICK, OVER."',
                  },
                ],
              },
              {
                number: '5',
                title: 'METHOD OF CONTROL',
                content: 'State timing of attack and any special instructions.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"AT MY COMMAND, OVER."',
                  },
                ],
              },
            ],
          },
        ],
      },
    },

    // GAME PLAN Page
    {
      type: 'content',
      id: 'game-plan',
      title: 'GAME PLAN & CAB S-LINE BRIEF',
      subtitle: 'TACTICAL PLANNING FRAMEWORK',
      badge: 'GP',
      pageNumber: 41,
      content: {
        sections: [
          {
            type: 'text',
            content: 'The Game Plan provides a simple framework for tactical planning and execution. The CAB S-Line Brief ensures all team members understand their roles and the mission parameters.',
          },
          {
            type: 'steps',
            title: 'GAME PLAN ELEMENTS',
            steps: [
              {
                number: '1',
                title: 'OBJECTIVE',
                content: 'What are we trying to accomplish? State the mission in clear, simple terms.',
              },
              {
                number: '2',
                title: 'ENEMY',
                content: 'What opposition do we expect? Size, location, capabilities, and likely actions.',
              },
              {
                number: '3',
                title: 'EXECUTION',
                content: 'How will we accomplish the mission? Concept of operations and key tasks.',
              },
              {
                number: '4',
                title: 'CONTINGENCIES',
                content: 'What if something goes wrong? Primary and alternate courses of action.',
              },
            ],
          },
          {
            type: 'steps',
            title: 'CAB S-LINE BRIEF',
            steps: [
              {
                number: 'C',
                title: 'CONDITIONS',
                content: 'Current situation and environmental factors affecting the operation.',
              },
              {
                number: 'A',
                title: 'ACTIONS',
                content: 'Specific tasks and responsibilities for each team member.',
              },
              {
                number: 'B',
                title: 'BATTLE DRILL',
                content: 'Standard procedures and immediate action drills to employ.',
              },
              {
                number: 'S',
                title: 'STANDARDS',
                content: 'Performance criteria and success indicators for the mission.',
              },
            ],
          },
        ],
      },
    },

    // CCA FW P-LINE Page
    {
      type: 'content',
      id: 'cca-fw',
      title: 'CCA FW P-LINE',
      subtitle: 'CLOSE COMBAT ATTACK FIXED WING PROCEDURES',
      badge: 'CCA',
      pageNumber: 43,
      content: {
        sections: [
          {
            type: 'text',
            content: 'Close Combat Attack Fixed Wing P-Line procedures ensure safe and effective coordination between ground forces and air support assets during combat operations.',
          },
          {
            type: 'steps',
            title: 'P-LINE PROCEDURES',
            steps: [
              {
                number: 'P',
                title: 'POSITION',
                content: 'Friendly position location using grid coordinates or reference point.',
              },
              {
                number: 'L',
                title: 'LASER',
                content: 'Laser designation codes and procedures if laser-guided munitions are used.',
              },
              {
                number: 'I',
                title: 'IDENTIFICATION',
                content: 'Target identification methods including marking and reference points.',
              },
              {
                number: 'N',
                title: 'NAVIGATION',
                content: 'Approach and egress routes for aircraft safety and effectiveness.',
              },
              {
                number: 'E',
                title: 'ENGAGEMENT',
                content: 'Rules of engagement, target priority, and attack authorization procedures.',
              },
            ],
          },
          {
            type: 'list',
            title: 'SAFETY CONSIDERATIONS',
            items: [
              { text: 'Minimum safe distances from friendly forces' },
              { text: 'No-fly zones and restricted airspace' },
              { text: 'Positive target identification requirements' },
              { text: 'Abort procedures and emergency protocols' },
            ],
          },
        ],
      },
    },

    // ACTIONS ON CONTACT Page
    {
      type: 'content',
      id: 'actions-contact',
      title: 'ACTIONS ON CONTACT',
      subtitle: 'IMMEDIATE ACTION DRILLS',
      badge: 'AOC',
      pageNumber: 45,
      content: {
        sections: [
          {
            type: 'text',
            content: 'Actions on contact are immediate responses to enemy engagement. These battle drills must be executed rapidly and aggressively to maintain the initiative and protect the force.',
          },
          {
            type: 'steps',
            title: 'CONTACT DRILL SEQUENCE',
            steps: [
              {
                number: '1',
                title: 'RETURN FIRE',
                content: 'Immediately return effective fire to suppress the enemy and gain fire superiority.',
              },
              {
                number: '2',
                title: 'TAKE COVER',
                content: 'Move to covered and concealed positions while maintaining fields of fire.',
              },
              {
                number: '3',
                title: 'REPORT CONTACT',
                content: 'Transmit contact report using SALUTE format to higher headquarters.',
              },
              {
                number: '4',
                title: 'DEVELOP SITUATION',
                content: 'Determine enemy size, location, and activity to plan appropriate response.',
              },
              {
                number: '5',
                title: 'EXECUTE DECISION',
                content: 'Attack, defend, bypass, or withdraw based on mission and enemy situation.',
              },
            ],
          },
          {
            type: 'list',
            title: 'LEADER RESPONSIBILITIES',
            items: [
              { text: 'Control rate and distribution of fire' },
              { text: 'Maneuver elements to gain advantage' },
              { text: 'Coordinate with supporting assets' },
              { text: 'Make tactical decisions based on METT-TC' },
            ],
          },
        ],
      },
    },

    // SALUTE REPORT Page
    {
      type: 'content',
      id: 'salute',
      title: 'SALUTE REPORT',
      subtitle: 'ENEMY CONTACT REPORTING FORMAT',
      badge: 'RPT',
      pageNumber: 46,
      content: {
        sections: [
          {
            type: 'text',
            content: 'The SALUTE report format provides a standardized method for reporting enemy contact and observations. This ensures critical information is communicated quickly and accurately.',
          },
          {
            type: 'steps',
            title: 'SALUTE FORMAT',
            steps: [
              {
                number: 'S',
                title: 'SIZE',
                content: 'Number of personnel, vehicles, or equipment observed.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"Squad-sized element, approximately 8-10 personnel"',
                  },
                ],
              },
              {
                number: 'A',
                title: 'ACTIVITY',
                content: 'What the enemy is doing or appears to be doing.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"Establishing defensive positions, digging in"',
                  },
                ],
              },
              {
                number: 'L',
                title: 'LOCATION',
                content: 'Where the enemy is located using grid coordinates or terrain reference.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"Grid 123456 or building complex 500m north of checkpoint"',
                  },
                ],
              },
              {
                number: 'U',
                title: 'UNIFORM/UNIT',
                content: 'Identification of enemy unit type, uniform, or equipment.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"Desert camouflage, carrying AK-47s and RPG"',
                  },
                ],
              },
              {
                number: 'T',
                title: 'TIME',
                content: 'When the observation was made (date-time group).',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"Time of observation: 091430NOV25"',
                  },
                ],
              },
              {
                number: 'E',
                title: 'EQUIPMENT',
                content: 'Weapons, vehicles, and other significant equipment observed.',
                substeps: [
                  {
                    number: 'Ex',
                    title: 'Example',
                    content: '"2x pickup trucks, crew-served weapons, radio antennas"',
                  },
                ],
              },
            ],
          },
        ],
      },
    },

    // Additional pages for remaining TOC items...
    {
      type: 'content',
      id: 'infantry-guide',
      title: 'INFANTRY QUICK GUIDE',
      subtitle: 'ESSENTIAL TACTICS & TECHNIQUES',
      badge: 'INF',
      pageNumber: 50,
      content: {
        sections: [
          {
            type: 'list',
            title: 'MOVEMENT TECHNIQUES',
            items: [
              { text: 'Traveling - used when enemy contact is not likely' },
              { text: 'Traveling Overwatch - used when enemy contact is possible' },
              { text: 'Bounding Overwatch - used when enemy contact is expected' },
            ],
          },
          {
            type: 'list',
            title: 'FIRE TEAM FORMATIONS',
            items: [
              { text: 'Wedge - provides good control and fields of fire' },
              { text: 'File - used in limited visibility or narrow terrain' },
              { text: 'Line - maximum firepower to the front' },
              { text: 'Echelon - good for flank security' },
            ],
          },
        ],
      },
    },

    {
      type: 'content',
      id: 'pci',
      title: 'PCI GUIDELINES',
      subtitle: 'PRE-COMBAT INSPECTION PROCEDURES',
      badge: 'PCI',
      pageNumber: 51,
      content: {
        sections: [
          {
            type: 'steps',
            title: 'PCI SEQUENCE',
            steps: [
              {
                number: '1',
                title: 'WEAPONS',
                content: 'Check weapon function, ammunition, and accessories.',
              },
              {
                number: '2',
                title: 'EQUIPMENT',
                content: 'Verify all mission-essential equipment is present and functional.',
              },
              {
                number: '3',
                title: 'UNIFORMS',
                content: 'Ensure proper uniform and protective equipment is worn.',
              },
              {
                number: '4',
                title: 'KNOWLEDGE',
                content: 'Confirm understanding of mission, signals, and procedures.',
              },
            ],
          },
        ],
      },
    },

    {
      type: 'content',
      id: 'guard-standard',
      title: 'GUARD STANDARD REQUIREMENTS',
      subtitle: 'SECURITY PROCEDURES & PROTOCOLS',
      badge: 'GRD',
      pageNumber: 52,
      content: {
        sections: [
          {
            type: 'list',
            title: 'GUARD DUTIES',
            items: [
              { text: 'Maintain constant vigilance and alertness' },
              { text: 'Challenge all personnel entering the area' },
              { text: 'Report all activities and incidents immediately' },
              { text: 'Maintain communication with guard headquarters' },
            ],
          },
        ],
      },
    },

    {
      type: 'content',
      id: 'hand-grenade',
      title: 'HAND GRENADE TABLE',
      subtitle: 'GRENADE SPECIFICATIONS & EMPLOYMENT',
      badge: 'GRN',
      pageNumber: 53,
      content: {
        sections: [
          {
            type: 'table',
            table: {
              headers: ['Type', 'Weight', 'Casualty Radius', 'Fuse Time', 'Employment'],
              rows: [
                {
                  Type: 'M67 Frag',
                  Weight: '14 oz',
                  'Casualty Radius': '15 meters',
                  'Fuse Time': '4-5 sec',
                  Employment: 'Anti-personnel',
                },
                {
                  Type: 'M84 Stun',
                  Weight: '15.5 oz',
                  'Casualty Radius': '5 meters',
                  'Fuse Time': '1.5 sec',
                  Employment: 'Non-lethal',
                },
                {
                  Type: 'AN-M8 Smoke',
                  Weight: '24 oz',
                  'Casualty Radius': 'N/A',
                  'Fuse Time': '1.5 sec',
                  Employment: 'Screening/Signaling',
                },
              ],
            },
          },
        ],
      },
    },

    {
      type: 'content',
      id: 'landing-zone',
      title: 'LANDING ZONE BRIEF',
      subtitle: 'HELICOPTER OPERATIONS PROCEDURES',
      badge: 'LZ',
      pageNumber: 54,
      content: {
        sections: [
          {
            type: 'steps',
            title: 'LZ ESTABLISHMENT',
            steps: [
              {
                number: '1',
                title: 'SITE SELECTION',
                content: 'Choose level area with minimum 100x100m clear zone, considering wind and obstacles.',
              },
              {
                number: '2',
                title: 'MARKING',
                content: 'Mark LZ with panels, smoke, or lights as briefed with aircrew.',
              },
              {
                number: '3',
                title: 'SECURITY',
                content: 'Establish 360-degree security around the landing zone.',
              },
              {
                number: '4',
                title: 'COMMUNICATION',
                content: 'Maintain radio contact with inbound aircraft using proper procedures.',
              },
            ],
          },
        ],
      },
    },

    {
      type: 'content',
      id: 'machine-gunner',
      title: 'MACHINE GUNNER\'S REFERENCE',
      subtitle: 'CREW-SERVED WEAPONS EMPLOYMENT',
      badge: 'MG',
      pageNumber: 55,
      content: {
        sections: [
          {
            type: 'list',
            title: 'EMPLOYMENT PRINCIPLES',
            items: [
              { text: 'Position for maximum effectiveness and survivability' },
              { text: 'Establish primary and alternate positions' },
              { text: 'Coordinate fires with adjacent units' },
              { text: 'Maintain ammunition supply and weapon serviceability' },
            ],
          },
          {
            type: 'table',
            table: {
              headers: ['Weapon', 'Maximum Range', 'Rate of Fire', 'Ammunition'],
              rows: [
                {
                  Weapon: 'M249 SAW',
                  'Maximum Range': '1000m',
                  'Rate of Fire': '750 RPM',
                  Ammunition: '5.56mm',
                },
                {
                  Weapon: 'M240B',
                  'Maximum Range': '1800m',
                  'Rate of Fire': '650 RPM',
                  Ammunition: '7.62mm',
                },
              ],
            },
          },
        ],
      },
    },

    {
      type: 'content',
      id: 'medevac',
      title: 'MEDEVAC / CASEVAC BRIEF',
      subtitle: 'MEDICAL EVACUATION PROCEDURES',
      badge: 'MED',
      pageNumber: 56,
      content: {
        sections: [
          {
            type: 'text',
            content: 'Medical evacuation procedures ensure rapid and effective treatment and evacuation of casualties. Use the 9-Line format for MEDEVAC requests.',
          },
          {
            type: 'steps',
            title: '9-LINE MEDEVAC REQUEST',
            steps: [
              {
                number: '1',
                title: 'LOCATION OF PICKUP SITE',
                content: 'Grid coordinates of pickup location.',
              },
              {
                number: '2',
                title: 'RADIO FREQUENCY',
                content: 'Frequency and call sign at pickup site.',
              },
              {
                number: '3',
                title: 'NUMBER OF PATIENTS',
                content: 'Number of patients by precedence (A=Urgent, B=Priority, C=Routine).',
              },
              {
                number: '4',
                title: 'SPECIAL EQUIPMENT',
                content: 'Special equipment required (hoist, ventilator, etc.).',
              },
              {
                number: '5',
                title: 'NUMBER OF LITTER/AMBULATORY',
                content: 'L=Litter patients, A=Ambulatory patients.',
              },
              {
                number: '6',
                title: 'SECURITY AT PICKUP SITE',
                content: 'N=No enemy, P=Possible enemy, E=Enemy in area, X=Armed escort required.',
              },
              {
                number: '7',
                title: 'METHOD OF MARKING',
                content: 'How pickup site will be marked.',
              },
              {
                number: '8',
                title: 'PATIENT NATIONALITY',
                content: 'A=US Military, B=US Civilian, C=Non-US Military, D=Non-US Civilian, E=EPW.',
              },
              {
                number: '9',
                title: 'NBC CONTAMINATION',
                content: 'Nuclear, Biological, Chemical contamination (if applicable).',
              },
            ],
          },
        ],
      },
    },
  ],
};
