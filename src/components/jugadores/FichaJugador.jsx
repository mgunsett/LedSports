import React from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  Box,
  Flex,
  Text,
  Image,
  Heading,
  Grid,
  useBreakpointValue,
  Link,
  Icon
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import ClubInfo from '@/components/jugadores/ClubInfo';
import CircularProgress from '@/components/jugadores/CircularProgress';
import SoccerFieldPosition from '@/components/jugadores/SoccerFieldPosition';
import { DTStats } from '@/components/jugadores/DTStats';
import { MdOutlineFileDownload } from "react-icons/md";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import { FaXTwitter, FaThreads } from "react-icons/fa6";

import './FichaJugador.css';

const MotionModalContent = motion(ModalContent);
const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

function FichaJugador({ isOpen, onClose, jugador }) {
  const jugadorData = jugador || {};
  // Directores técnicos (data/tecnicos.js): sin dorsal, pie hábil ni posición en cancha
  const isDT = Boolean(jugadorData.dt);
// Circulos de progreso
  const aereo = jugadorData.aereo;
  const recuperos = jugadorData.recuperos;
  const pases = jugadorData.pases;
  const oportunidadDeTiro = jugadorData.tiros;
  const fitness = jugadorData.fitness;
  const reflejos = jugadorData.reflejos;
// Ficha Estadísticas
  const goals = jugadorData.goals;
  const partidos = jugadorData.partidos;
  const asistencias = jugadorData.asistencias;
  const vallaInvicta = jugadorData.vallaInvicta;
// Redes Sociales
  const instagram = jugadorData.instagram;
  const tiktok = jugadorData.tiktok;
  const twitter = jugadorData.twitter;
  const threads = jugadorData.threads;
  const hasRedes = Boolean(instagram || tiktok || twitter || threads);
// Ficha PDF
  const ficha = jugadorData.ficha;
// Datos extra de la carrera para DT (completan "Estadísticas Generales")
  const carrera = [...(jugadorData.clubLogoActual || []), ...(jugadorData.trayectoria || [])];
  const dtRows = isDT ? [
    jugadorData.debutDT && { label: 'Debut como DT', value: jugadorData.debutDT },
    jugadorData.statsDT?.ganados != null && { label: 'Partidos ganados', value: jugadorData.statsDT.ganados },
    { label: 'Clubes en su carrera', value: new Set(carrera.map((c) => c.name)).size },
    { label: 'Títulos', value: carrera.reduce((n, c) => n + (c.trophies?.length || 0), 0) },
  ].filter(Boolean) : [];

  const isMobile = useBreakpointValue({ base: true, sm: false, md: false });

  return (
    <Modal
      isCentered
      isOpen={isOpen}
      onClose={onClose} 
      size={{base:'100%', md:'8xl'}}  
    >
      <ModalOverlay
        bg="transparent"
        backdropFilter="blur(5px)"
      />
      <MotionModalContent
        maxW={{ base: '95vw', md: '90vw', lg: '85vw' }}
        maxH={{ base: '98vh', md: '90vh', lg: '88vh' }}
        h={{ base: '100vh', md: '88 vh' }}
        bg="transparent"
        overflow="hidden"
        borderRadius="2xl"
        boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.5)"
        initial={isMobile ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 60 }}
        animate={ isMobile ? { opacity: 1, scale: 1, y: 0} : { opacity: 1, scale: 1, y: 0 }}
        exit={ isMobile ? { opacity: 1, scale: 1, y: 0} :   { opacity: 0, scale: 0.9, y: 60 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <ModalBody p={0}   >
          <Box
            position="relative"
            w="100%"
            h={{base: "100vh", md: "88vh"}}
            bgGradient="linear(135deg, gray.900 0%, black 50%, gray.900 100%)"
            overflow={{base: "auto", md: "hidden"}} 
          >
            <Box
              position="absolute"
              top="-10%"
              right="-5%"
              w="300px"
              h="300px"
              bg="orange.500"
              opacity={0.1}
              filter="blur(80px)"
              borderRadius="full"
            />
            <Box
              position="absolute"
              bottom="-10%"
              left="-5%"
              w="250px"
              h="250px"
              bg="orange.600"
              opacity={0.08}
              filter="blur(70px)"
              borderRadius="full"
            />

            <ModalCloseButton
              position="absolute"
              top={4}
              right={4}
              color="white"
              bg="whiteAlpha.200"
              borderRadius="full"
              _hover={{ bg: 'red.500', transform: 'scale(1.1)' }}
              _active={{ transform: 'scale(0.95)' }}
              transition="all 0.2s"
              zIndex={10}
            />

            <Flex h="100%" position="relative" direction={{ base: 'column', md: 'row' }}>
              <MotionBox
                w={{ base: '100%', md: '35%' }}
                h={{ base: '35%', md: '100%' }}
                flexShrink={isDT ? 0 : undefined}
                position="relative"
                overflow="hidden"
                initial={isMobile ? {x: 0, opacity: 1} : {x: -100, opacity: 0}}
                animate={{ x: 0, opacity: 1 }}
                transition={isMobile ? { duration: 0, delay: 0 } : { duration: 0.6, delay: 0.2 }}
              >
                <Image
                  src={jugadorData.img}
                  alt={jugadorData.name || 'Jugador'}
                  objectFit={{ base:'contain', md:'cover' }}
                  w={{base: "120%", md: "100%"}} 
                  h={{base: "150%", md: "100%"}}
                  objectPosition= 'center top'
                  pt={{base: "5px", md: "0%"}}
                />
                <Box
                  position="absolute"
                  inset="0"
                  bgGradient="linear(to-r, transparent 0%, gray.900 95%)"
                  display={{ base: 'none', md: 'block' }}
                />
                <Box
                  position="absolute"
                  inset="0"
                  bgGradient="linear(to-t, gray.900 0%, transparent 40%)"
                />
                <Box
                  position="absolute"
                  top="0"
                  left="0"
                  w={{ base: '100%', md: '4px' }}
                  h={{ base: '4px', md: '100%' }}
                  bg="orange.400"
                  boxShadow="0 0 20px rgba(251, 146, 60, 0.6)"
                />
              </MotionBox>

              <MotionFlex
                w={{ base: '100%', md: '60%' }}
                h={{ base: isDT ? 'auto' : '65%', md: '100%' }}
                direction="column"
                p={{ base: 4, md: 6}}
                initial={isMobile ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={isMobile ? { duration: 0, delay: 0 } : { duration: 0.6, delay: 0.3 }}
              >
                  <Box mb={{ base: 4, md: 6 }}>
                    <Flex align="center" justify="space-between" gap={4} mb={2} w="100%">
                      <Flex align="center" gap={3} flexShrink={0}>
                        <Box
                          w="40px"
                          h="2px"
                          bg="orange.400"
                          boxShadow="0 0 10px rgba(251, 146, 60, 0.6)"
                        />
                        <Text
                          fontSize={{ base: '10px', md: 'sm' }}
                          fontWeight="bold"
                          color="orange.300"
                          textTransform="uppercase"
                          letterSpacing="wider"
                        >
                          {isDT ? 'Director técnico' : jugadorData.position || 'Forward'}
                        </Text>
                      </Flex>
                      <Flex
                      flex="1"
                      minW={0}
                      maxW={{ base: '50%', md: '60%' }}
                      gap={2}
                      align="center"
                      justify="flex-end"
                      wrap="wrap"
                      >
                        {jugadorData.trayectoria ? (
                            jugadorData.trayectoria.map((club, index) => (
                                <ClubInfo key={index} clubData={club}>
                                    <Image
                                      loading="lazy"
                                      decoding="async"
                                      src={club.logo}
                                      alt={club.name}
                                      w={{ base: "20px", md: "30px" }}
                                      h={{ base: "20px", md: "30px" }}
                                      objectFit="contain"
                                      opacity={0.8}
                                      _hover={{ opacity: 1, transform: 'scale(1.1)' }}
                                      transition="all 0.2s"
                                      fallback={<Box w={{ base: "20px", md: "30px" }} h={{ base: "20px", md: "30px" }} bg="whiteAlpha.200" borderRadius="full" />}
                                    />
                                </ClubInfo>
                            ))
                        ) : (<Text fontSize={{ base: '10px', md: 'sm' }} color="whiteAlpha.600">Sin trayectoria</Text>
                        )}
                      </Flex>
                    </Flex>
                    <Flex align="baseline" gap={3} flexWrap="wrap">
                      <Heading
                        fontSize={{ base: '3xl', md: '4xl', lg: '5xl' }}
                        fontWeight="black"
                        color="white"
                        letterSpacing="tight"
                        lineHeight="1"
                      >
                        {jugadorData.Firstname || 'Nombre'}
                      </Heading>
                      <Text
                        fontSize={{ base: '4xl', md: '5xl', lg: '6xl' }}
                        fontWeight="black"
                        color="orange.400"
                        letterSpacing="tight"
                        lineHeight="1"
                      >
                        {isDT ? 'DT' : jugadorData.number || '10'}
                      </Text>
                    </Flex>
                    <Heading
                      fontSize={{ base: '3xl', md: '4xl', lg: '6xl' }}
                      fontWeight="black"
                      color="orange.400"
                      letterSpacing="tight"
                      lineHeight="1.1"
                      textTransform="uppercase"
                    >
                      {jugadorData.Lastname || 'Apellido'}
                    </Heading>
                  </Box>
                
                <Grid
                  templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }}
                  gap={{ base: 6, md: 6 }}
                  mb={{ base: 4, md: 6 }}
                  pb={{ base: 4, md: 6 }}
                  borderBottom="1px solid"
                  borderColor="whiteAlpha.200"
                  overflowY={{base:"visible", md:'hidden'}} 
                >
                  <Box>
                    <Text
                      fontSize={{base:"10px", md:"xs"}}
                      color="whiteAlpha.600"
                      fontWeight="semibold"
                      mb={2}
                    >
                      FECHA NAC.
                    </Text>
                    <Text fontSize={{base: "12px", md: "xs"}}  color="white" fontWeight="bold">
                      {jugadorData.birthDate || '01/01/1990'}
                    </Text>
                  </Box>
                  <Box ml={{base: 0, md:-8}}>
                    <Text
                      fontSize={{base:"10px", md:"xs"}}
                      color="whiteAlpha.600"  
                      fontWeight="semibold"
                      mb={2}
                    >
                      PAÍS
                    </Text>
                    <Text 
                    fontSize={{base: "12px", md: "xs"}} 
                    color="white" 
                    fontWeight="bold"
                    >
                      {jugadorData.country || 'Argentina'}
                    </Text>
                  </Box>
                  <Box ml={{base: 0, md:-8}}>
                    <Text
                      fontSize={{base:"10px", md:"xs"}}
                      color="whiteAlpha.600"
                      fontWeight="semibold"
                      mb={1}
                    >
                      CLUB ACTUAL
                    </Text>
                    <Flex  align="center" gap={2} boxSize='max-content'>
                      {jugadorData.clubLogoActual && (
                        <ClubInfo clubData={Array.isArray(jugadorData.clubLogoActual) ? jugadorData.clubLogoActual[0] : null}>
                          <Image
                            loading="lazy"
                            decoding="async"
                            src={Array.isArray(jugadorData.clubLogoActual) ? jugadorData.clubLogoActual[0].logo : jugadorData.clubLogoActual}
                            alt={jugadorData.club || 'Club Logo'}
                            w={{ base: "20px", md: "25px" }}
                            h={{ base: "20px", md: "25px" }}
                            objectFit="contain"
                          />
                        </ClubInfo>
                      )}
                      <Text fontSize={{base: "12px", md: "sm"}} color="white" fontWeight="bold">
                        {jugadorData.club || 'Jugador libre'}
                      </Text>
                    </Flex>
                  </Box>
                  <Box ml={{base: 0, md:0}}>
                    <Text
                      fontSize={{base:"10px", md:"xs"}}
                      color="whiteAlpha.600"
                      fontWeight="semibold"
                      mb={2}
                    >
                      ESTATURA
                    </Text>
                    <Text fontSize={{base: "12px", md: "sm"}} color="white" fontWeight="bold">
                      {jugadorData.altura || (isDT ? '—' : '1.80 m')}
                    </Text>
                  </Box>
                </Grid>
                {isMobile ? (
                    <Flex
                      flexDirection= 'column'
                      alignItems="center"
                      justifyContent="center"
                      h="100%"
                      w="100%"
                      gap={4}
                      pb={6}
                    >
                      {!isDT && (
                      <Flex
                        gap={6}
                        mb={4}
                        mt={{base: 2, md: 0}}
                        justify="center"
                        flexWrap="wrap"
                        >
                          {reflejos ? (
                          <CircularProgress
                            value={reflejos}
                            label="Reflejos"
                            size={90}
                          />
                          ) : null}
                          {recuperos ? (
                          <CircularProgress
                            value={recuperos}
                            label="Recuperos"
                            size={90}
                          />
                          ) : null}
                          {aereo ? (
                          <CircularProgress
                            value={aereo}
                            label="Juego aéreo"
                            size={90}
                          />
                          ) : null}
                          {pases ? (
                          <CircularProgress
                            value={pases}
                            label="Precisión pases"
                            size={90}
                          />
                          ) : null}
                          {oportunidadDeTiro ? (
                          <CircularProgress 
                            value={oportunidadDeTiro}
                            label="Tiros al arco"
                            size={90} 
                          />
                          ) : null}
                          {fitness ? (
                          <CircularProgress
                            value={fitness}
                            label="Condición física"
                            size={90}
                          />
                          ) : null}
                      </Flex>
                      )}
                      <Flex
                        flexDirection= 'column'
                        justifyContent='center'
                        alignItems='center'
                        w="100%"
                        h="100%"
                        gap={4}
                        mb={6}
                        >
                          <Flex
                          flexDirection= 'row'
                          alignItems="center"
                          justifyContent="center"
                          w="100%"
                          h="100%"                                                                    
                          >
                            <Flex
                              className={isDT ? undefined : 'estadisticas_mobile'}
                              w="100%"
                              h={isDT ? 'auto' : '110%'}
                              flexDirection='column'
                              alignItems="space-between"
                              justifyContent="start"
                              bg="whiteAlpha.50"
                              borderRadius="lg"
                              p={4}
                              border="1px solid"
                              borderColor="whiteAlpha.200"
                            >
                              <Text
                                fontSize="xs"
                                color="orange.300"
                                fontWeight="bold"
                                mt={2}
                                mb={4}
                                textTransform="uppercase"
                              >
                                Estadísticas Generales
                              </Text>
                              {vallaInvicta ? (
                                <Flex justify="space-between" mb={2}>
                                  <Text fontSize="xs" color="whiteAlpha.700">
                                    Vallas invictas
                                  </Text>
                                  <Text fontSize="xs" color="white" fontWeight="bold">
                                    {vallaInvicta}
                                  </Text>
                                </Flex>
                              ) : null}
                              {asistencias ? (
                                <Flex justify="space-between" mb={2}>
                                  <Text fontSize="xs" color="whiteAlpha.700">
                                    Asistencias
                                  </Text>
                                  <Text fontSize="xs" color="white" fontWeight="bold">
                                    {asistencias}
                                  </Text>
                                </Flex>
                              ) : null}
                              {goals ? (
                              <Flex justify="space-between" mb={2}>
                                <Text fontSize="xs" color="whiteAlpha.700">
                                  Goles
                                </Text>
                                <Text fontSize="xs" color="white" fontWeight="bold">
                                  {goals}
                                </Text>
                              </Flex>
                              ) : null}
                              <Flex justify="space-between" mb={2}>
                                <Text fontSize="xs" color="whiteAlpha.700">
                                  {isDT ? 'Partidos dirigidos' : 'Partidos'}
                                </Text>
                                <Text fontSize="xs" color="white" fontWeight="bold">
                                  {partidos}
                                </Text>
                              </Flex>
                              {dtRows.map((row) => (
                                <Flex key={row.label} justify="space-between" mb={2}>
                                  <Text fontSize="xs" color="whiteAlpha.700">{row.label}</Text>
                                  <Text fontSize="xs" color="white" fontWeight="bold">{row.value}</Text>
                                </Flex>
                              ))}
                              {!isDT && (
                                <Flex justify="space-between" mb={2}>
                                  <Text fontSize="xs" color="whiteAlpha.700">
                                    Pie hábil
                                  </Text>
                                  <Text fontSize="xs" color="white" fontWeight="bold">
                                    {jugadorData.pieHabil}
                                  </Text>
                                </Flex>
                              )}
                            </Flex>
                            {!isDT && (
                            <Box
                              bg="whiteAlpha.50"
                              borderRadius="lg"
                              border="1px solid"
                              borderColor="whiteAlpha.200"
                              w="38%"
                              maxW="40"
                              flexShrink={0}
                              alignSelf="stretch"
                              display="flex"
                              alignItems="center"
                              ml={3}
                              p={2}
                            >
                              <SoccerFieldPosition position={jugadorData.position} orientation="vertical" />
                            </Box>
                            )}
                          </Flex>
                          {isDT && <DTStats stats={jugadorData.statsDT} compact />}
                          {isDT && (
                          <Flex
                            w="100%"
                            align="center"
                            justify="space-between"
                            gap={3}
                            bg="whiteAlpha.50"
                            borderRadius="lg"
                            p={4}
                            border="1px solid"
                            borderColor="whiteAlpha.200"
                          >
                            <Text fontSize="xs" color="orange.300" fontWeight="bold" textTransform="uppercase">
                              Redes Sociales
                            </Text>
                            {hasRedes ? (
                            <Flex gap={4}>
                              { instagram ? (
                              <Link href={`https://www.instagram.com/${instagram}`} isExternal aria-label="Instagram">
                                <Icon as={FaInstagram} color="white" boxSize={4} transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { tiktok ? (
                              <Link href={`https://www.tiktok.com/${tiktok}`} isExternal aria-label="TikTok">
                                <Icon as={FaTiktok} color="white" boxSize={4} transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { twitter ? (
                              <Link href={`https://twitter.com/${twitter}`} isExternal aria-label="X">
                                <Icon as={FaXTwitter} color="white" boxSize={4} transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { threads ? (
                              <Link href={`https://www.threads.net/${threads}`} isExternal aria-label="Threads">
                                <Icon as={FaThreads} color="white" boxSize={4} transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                            </Flex>
                            ) : (
                            <Text fontSize="xs" color="whiteAlpha.500">Sin redes cargadas</Text>
                            )}
                          </Flex>
                          )}
                        {!isDT && (
                        <Flex
                            w="100%"
                            h="40%"
                            flexDirection='column'
                            alignItems="space-between"
                            justifyContent="center"
                            bg="whiteAlpha.50"
                            borderRadius="lg"
                            p={4}
                            pb={2}
                            border="1px solid"
                            borderColor="whiteAlpha.200"
                          >
                            <Text
                              fontSize="xs"
                              color="orange.300"
                              fontWeight="bold"
                              textTransform="uppercase"
                              mb={'5px'}
                            >
                              Ficha
                            </Text>
                            <Flex justify="space-between" mb={2}>
                              <Text fontSize="xs" color="whiteAlpha.700">
                                Descargar PDF
                              </Text>
                              <MdOutlineFileDownload size={16} color="white" />
                            </Flex>
                            <Flex justify="space-between">
                            <Text
                              fontSize="xs"
                              color="orange.300"
                              fontWeight="bold"
                              textTransform="uppercase"
                              mb={'7px'}
                            >
                              Redes Sociales
                            </Text>
                            <Flex justify="flex-start" mb={2} gap={3}>
                              { instagram ? (
                              <Link href={`https://www.instagram.com/${instagram}`} isExternal>
                                <Icon as={FaInstagram} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { tiktok ? (
                              <Link href={`https://www.tiktok.com/${tiktok}`} isExternal>
                                <Icon as={FaTiktok} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { twitter ? (
                              <Link href={`https://twitter.com/${twitter}`} isExternal>
                                <Icon as={FaXTwitter} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { threads ? (
                              <Link href={`https://www.threads.net/${threads}`} isExternal>
                                <Icon as={FaThreads} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                            </Flex>
                            </Flex>
                          </Flex>
                        )}
                      </Flex>
                    </Flex>
                ) : (
                  <Box
                    id="stats"
                    flex="1"
                    overflowY='hidden'
                    h= '100%'
                  >
                    <Flex
                      flexDirection= 'row'
                      alignItems={isDT ? 'stretch' : 'flex-start'}
                      justifyContent='center'
                      h="100%"
                      gap={8}
                    >
                      <Flex
                        flexDirection= 'column'
                        alignItems="center"
                        justifyContent="flex-start"
                        h="100%"
                        w="43%"
                        gap={'16px'}                     
                        >
                          <MotionFlex
                            w="100%"
                            flex={isDT ? '1' : undefined}
                            flexDirection='column'
                            alignItems="space-between"
                            justifyContent={isDT ? 'flex-start' : 'center'}
                            bg="whiteAlpha.50"
                            borderRadius="lg"
                            p={4}
                            border="1px solid"
                            borderColor="whiteAlpha.200"
                            transition={{ duration: 0.3 }}
                          >
                            <Text
                              fontSize="xs"
                              color="orange.300"
                              fontWeight="bold"
                              mb={3}
                              textTransform="uppercase"
                            >
                              Estadísticas Generales
                            </Text>
                            { vallaInvicta ? (
                            <Flex justify="space-between" mb={2}>
                              <Text fontSize="xs" color="whiteAlpha.700">
                                Vallas invictas
                              </Text>
                              <Text fontSize="xs" color="white" fontWeight="bold">
                                {vallaInvicta}
                              </Text>
                            </Flex>
                            ) : null}
                            { asistencias ? (
                            <Flex justify="space-between" mb={2}>
                              <Text fontSize="xs" color="whiteAlpha.700">
                                Asistencias
                              </Text>
                              <Text fontSize="xs" color="white" fontWeight="bold">
                                {asistencias}
                              </Text>
                            </Flex>
                            ) : null}
                            { goals ? (
                            <Flex justify="space-between" mb={2}>
                              <Text fontSize="xs" color="whiteAlpha.700">
                                Goles
                              </Text>
                              <Text fontSize="xs" color="white" fontWeight="bold">
                                {goals}
                              </Text>
                            </Flex>
                            ) : null}
                            <Flex justify="space-between" mb={2}>
                              <Text fontSize="xs" color="whiteAlpha.700">
                                {isDT ? 'Partidos dirigidos' : 'Partidos'}
                              </Text>
                              <Text fontSize="xs" color="white" fontWeight="bold">
                                {partidos}
                              </Text>
                            </Flex>
                            {dtRows.map((row) => (
                              <Flex key={row.label} justify="space-between" mb={2}>
                                <Text fontSize="xs" color="whiteAlpha.700">{row.label}</Text>
                                <Text fontSize="xs" color="white" fontWeight="bold">{row.value}</Text>
                              </Flex>
                            ))}
                            {!isDT && (
                              <Flex justify="space-between" mb={2}>
                                <Text fontSize="xs" color="whiteAlpha.700">
                                  Pie hábil
                                </Text>
                                <Text fontSize="xs" color="white" fontWeight="bold">
                                  {jugadorData.pieHabil}
                                </Text>
                              </Flex>
                            )}
                          </MotionFlex>
                          <MotionFlex
                            w="100%"
                            h={isDT ? 'auto' : '40%'}
                            flexDirection={isDT ? 'row' : 'column'}
                            alignItems={isDT ? 'center' : 'space-between'}
                            justifyContent={isDT ? 'space-between' : 'center'}
                            bg="whiteAlpha.50"
                            borderRadius="lg"
                            p={isDT ? 3 : 4}
                            pb={isDT ? 3 : 2}
                            border="1px solid"
                            borderColor="whiteAlpha.200"
                            transition={{ duration: 0.3 }}
                          >
                            {!isDT && (
                            <>
                            <Text
                              fontSize="xs"
                              color="orange.300"
                              fontWeight="bold"
                              textTransform="uppercase"
                              mb={'5px'}
                            >
                              Ficha
                            </Text>
                            <Flex justify="space-between" mb={2}>
                              <Text fontSize="xs" color="whiteAlpha.700">
                                Descargar PDF
                              </Text>
                              <Link href={jugadorData.ficha} isExternal>
                                <Icon
                                as={MdOutlineFileDownload}
                                size={16}
                                color="white"
                                _hover={{ color: 'orange.300' }}
                                />
                              </Link>
                            </Flex>
                            </>
                            )}
                            {isDT && (
                            <Text fontSize="xs" color="orange.300" fontWeight="bold" textTransform="uppercase">
                              Redes
                            </Text>
                            )}
                            {isDT && !hasRedes && (
                            <Text fontSize="xs" color="whiteAlpha.500">Sin redes cargadas</Text>
                            )}
                            {hasRedes && (
                            <>
                            {!isDT && (
                            <Text
                              fontSize="xs"
                              color="orange.300"
                              fontWeight="bold"
                              textTransform="uppercase"
                              mb={'7px'}
                            >
                              Redes Sociales
                            </Text>
                            )}
                            <Flex justify="flex-start" mb={isDT ? 0 : 2} gap={3}>
                              { instagram ? (
                              <Link href={`https://www.instagram.com/${instagram}`} isExternal>
                                <Icon as={FaInstagram} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { tiktok ? (
                              <Link href={`https://www.tiktok.com/${tiktok}`} isExternal>
                                <Icon as={FaTiktok} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { twitter ? (
                              <Link href={`https://twitter.com/${twitter}`} isExternal>
                                <Icon as={FaXTwitter} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                              { threads ? (
                              <Link href={`https://www.threads.net/${threads}`} isExternal>
                                <Icon as={FaThreads} color="white" boxSize='15px' transition="all 0.4s ease" _hover={{ color: 'orange.300' }} />
                              </Link>
                              ) : null}
                            </Flex>
                            </>
                            )}
                          </MotionFlex>
                      </Flex>
                      <MotionFlex
                        order={{ base: 1, md: 0 }}
                        transition={{ duration: 0.3 }}
                        flexDirection= 'column'
                        alignItems={isDT ? 'stretch' : 'center'}
                        justifyContent="center"
                        w="70%"
                      >
                        <Flex
                          display={isDT ? 'none' : 'flex'}
                          gap={{ base: 3, md: 6 }}
                          mb={{ base: 4, md: 6 }}
                          justify="end"
                          flexWrap="wrap"
                        > 
                          {reflejos ? (
                          <CircularProgress
                            value={reflejos}
                            label="Reflejos"
                            size={90}
                          />
                          ) : null}
                          {recuperos ? (
                          <CircularProgress
                            value={recuperos}
                            label="Quites por partido"
                            size={90}
                          />
                          ) : null}
                          {aereo ? (
                          <CircularProgress
                            value={aereo}
                            label="Juego aéreo"
                            size={90}
                          />
                          ) : null}
                          {pases ? (
                          <CircularProgress
                            value={pases}
                            label="Precisión pases"
                            size={90}
                          />
                          ) : null}
                          {oportunidadDeTiro ? (
                          <CircularProgress 
                            value={oportunidadDeTiro}
                            label="Oportunidad de tiro"
                            size={90} 
                          />
                          ) : null}
                          {fitness ? (
                          <CircularProgress
                            value={fitness}
                            label="Condición física"
                            size={90}
                          />
                          ) : null}
                        </Flex>

                        {isDT ? (
                          <DTStats stats={jugadorData.statsDT} />
                        ) : (
                        <MotionBox
                          position="relative"
                          bg="whiteAlpha.50"
                          borderRadius="lg"
                          border="1px solid"
                          borderColor="whiteAlpha.200"
                          transition={{ duration: 0.3 }}
                          w={{ md: '90%', xl: '70%' }}
                          maxW="md"
                          p={3}
                        >
                          <SoccerFieldPosition position={jugadorData.position} />
                        </MotionBox>
                        )}
                      </MotionFlex>
                    </Flex> 
                  </Box>
                )}
              </MotionFlex>
            </Flex>
          </Box>
        </ModalBody>
      </MotionModalContent>
    </Modal>
  );
}

export default FichaJugador;