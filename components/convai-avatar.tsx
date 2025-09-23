// "use client"

// import type React from "react"

// import { useRef, useState, useEffect } from "react"
// import { Canvas, useFrame } from "@react-three/fiber"
// import { OrbitControls, Environment, Html, Text } from "@react-three/drei"
// import { Suspense } from "react"
// import type { Mesh } from "three"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent } from "@/components/ui/card"
// import { MessageCircle, Mic, MicOff, Send } from "lucide-react"
// import { useChat } from "@ai-sdk/react"
// import { DefaultChatTransport } from "ai"

// // 3D Avatar Model Component
// function AvatarModel({ isListening, isSpeaking }: { isListening: boolean; isSpeaking: boolean }) {
//   const meshRef = useRef<Mesh>(null)
//   const [hovered, setHovered] = useState(false)

//   useFrame((state) => {
//     if (meshRef.current) {
//       // Gentle floating animation
//       meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1

//       // Subtle rotation when speaking
//       if (isSpeaking) {
//         meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1
//       }

//       // Scale effect when listening
//       const targetScale = isListening ? 1.1 : hovered ? 1.05 : 1
//       meshRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale } as any, 0.1)
//     }
//   })

//   return (
//     <group>
//       {/* Main Avatar Sphere */}
//       <mesh
//         ref={meshRef}
//         position={[0, 0, 0]}
//         onPointerOver={() => setHovered(true)}
//         onPointerOut={() => setHovered(false)}
//       >
//         <sphereGeometry args={[1, 32, 32]} />
//         <meshStandardMaterial
//           color={isListening ? "#a855f7" : isSpeaking ? "#8b5cf6" : "#7c3aed"}
//           emissive={isListening ? "#4c1d95" : isSpeaking ? "#3730a3" : "#1e1b4b"}
//           emissiveIntensity={0.2}
//           roughness={0.3}
//           metalness={0.1}
//         />
//       </mesh>

//       {/* Floating particles around avatar when active */}
//       {(isListening || isSpeaking) && (
//         <>
//           {[...Array(8)].map((_, i) => (
//             <mesh
//               key={i}
//               position={[
//                 Math.cos((i / 8) * Math.PI * 2) * 2,
//                 Math.sin((i / 8) * Math.PI * 2) * 0.5,
//                 Math.sin((i / 8) * Math.PI * 2) * 2,
//               ]}
//             >
//               <sphereGeometry args={[0.05, 8, 8]} />
//               <meshStandardMaterial color="#a855f7" emissive="#4c1d95" emissiveIntensity={0.5} />
//             </mesh>
//           ))}
//         </>
//       )}

//       {/* Status indicator */}
//       <Html position={[0, -1.8, 0]} center>
//         <div className="bg-purple-900/90 backdrop-blur-sm rounded-lg p-3 text-white text-sm flex items-center space-x-2">
//           <MessageCircle className="w-4 h-4" />
//           <span>{isListening ? "Listening..." : isSpeaking ? "Speaking..." : "Chat with me!"}</span>
//         </div>
//       </Html>

//       {/* Name label */}
//       <Text
//         position={[0, 1.8, 0]}
//         fontSize={0.3}
//         color="#a855f7"
//         anchorX="center"
//         anchorY="middle"
//         font="/fonts/Geist-Bold.ttf"
//       >
//         Imad AI Assistant
//       </Text>
//     </group>
//   )
// }

// // Chat Interface Component
// function ChatInterface({
//   isOpen,
//   onToggle,
//   onSendMessage,
//   messages,
//   isLoading,
// }: {
//   isOpen: boolean
//   onToggle: () => void
//   onSendMessage: (message: string) => void
//   messages: any[]
//   isLoading: boolean
// }) {
//   const [input, setInput] = useState("")
//   const [isListening, setIsListening] = useState(false)

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     if (input.trim()) {
//       onSendMessage(input)
//       setInput("")
//     }
//   }

//   const toggleVoiceInput = () => {
//     setIsListening(!isListening)
//     // Voice input implementation would go here
//     // For now, just toggle the state
//   }

//   if (!isOpen) {
//     return (
//       <div className="absolute bottom-4 right-4">
//         <Button onClick={onToggle} size="lg" className="rounded-full w-14 h-14 bg-purple-600 hover:bg-purple-700">
//           <MessageCircle className="w-6 h-6" />
//         </Button>
//       </div>
//     )
//   }

//   return (
//     <div className="absolute bottom-4 right-4 w-80">
//       <Card className="border-purple-500/20">
//         <CardContent className="p-4">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="font-semibold text-purple-400">Chat with Imad AI</h3>
//             <Button variant="ghost" size="sm" onClick={onToggle}>
//               ×
//             </Button>
//           </div>

//           {/* Messages */}
//           <div className="h-64 overflow-y-auto mb-4 space-y-2">
//             {messages.length === 0 && (
//               <div className="text-center text-muted-foreground text-sm">
//                 Hi! I'm Imad's AI assistant. Ask me anything about his work, skills, or projects!
//               </div>
//             )}
//             {messages.map((message, index) => (
//               <div
//                 key={index}
//                 className={`p-2 rounded-lg text-sm ${
//                   message.role === "user" ? "bg-purple-600 text-white ml-8" : "bg-muted mr-8"
//                 }`}
//               >
//                 {message.parts?.[0]?.text || message.content}
//               </div>
//             ))}
//             {isLoading && (
//               <div className="bg-muted mr-8 p-2 rounded-lg text-sm">
//                 <div className="flex space-x-1">
//                   <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
//                   <div
//                     className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
//                     style={{ animationDelay: "0.1s" }}
//                   ></div>
//                   <div
//                     className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
//                     style={{ animationDelay: "0.2s" }}
//                   ></div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Input */}
//           <form onSubmit={handleSubmit} className="flex space-x-2">
//             <Input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Ask me anything..."
//               className="flex-1"
//               disabled={isLoading}
//             />
//             <Button
//               type="button"
//               variant="outline"
//               size="icon"
//               onClick={toggleVoiceInput}
//               className={isListening ? "bg-purple-600 text-white" : ""}
//             >
//               {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
//             </Button>
//             <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
//               <Send className="w-4 h-4" />
//             </Button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

// // Main Convai Avatar Component
// export default function ConvaiAvatar() {
//   const [chatOpen, setChatOpen] = useState(false)
//   const [isListening, setIsListening] = useState(false)
//   const [isSpeaking, setIsSpeaking] = useState(false)

//   const { messages, sendMessage, status } = useChat({
//     transport: new DefaultChatTransport({ api: "/api/chat" }),
//     initialMessages: [
//       {
//         id: "welcome",
//         role: "assistant",
//         parts: [
//           {
//             type: "text",
//             text: "Hello! I'm Imad's AI assistant. I can tell you about his skills, projects, and experience. What would you like to know?",
//           },
//         ],
//       },
//     ],
//   })

//   const handleSendMessage = async (message: string) => {
//     setIsSpeaking(true)
//     await sendMessage({ text: message })

//     // Simulate speaking duration
//     setTimeout(() => {
//       setIsSpeaking(false)
//     }, 2000)
//   }

//   useEffect(() => {
//     if (status === "in_progress") {
//       setIsSpeaking(true)
//     } else {
//       setIsSpeaking(false)
//     }
//   }, [status])

//   return (
//     <div className="relative w-full h-full">
//       {/* 3D Avatar */}
//       <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
//         <Suspense fallback={null}>
//           <Environment preset="studio" />
//           <ambientLight intensity={0.5} />
//           <pointLight position={[10, 10, 10]} intensity={1} />
//           <AvatarModel isListening={isListening} isSpeaking={isSpeaking} />
//           <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
//         </Suspense>
//       </Canvas>

//       {/* Chat Interface */}
//       <ChatInterface
//         isOpen={chatOpen}
//         onToggle={() => setChatOpen(!chatOpen)}
//         onSendMessage={handleSendMessage}
//         messages={messages}
//         isLoading={status === "in_progress"}
//       />
//     </div>
//   )
// }

const ConvaiAvatar = () => {
    return ( <>
    </> );
}
 
export default ConvaiAvatar;