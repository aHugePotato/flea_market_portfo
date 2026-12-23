"use client"
import { useContext } from 'react';
import { DotGroup, CarouselContext, CarouselProvider, Slider, Slide, ButtonBack, ButtonNext } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import Box from '@mui/material/Box';
import Image from 'next/image';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

type Props = {
    sx?: object,
    imgUrlPaths: string[]
    mainImgSizes: string
}

export default function Carousel(props: Props) {
    return (
        <CarouselProvider
            naturalSlideWidth={100}
            naturalSlideHeight={100}
            totalSlides={props.imgUrlPaths.length}
        >
            <CarouselInner {...props} />
        </CarouselProvider>
    )
}

function CarouselInner({ sx, imgUrlPaths, mainImgSizes }: Props) {
    const carouselContext = useContext(CarouselContext)
    const { currentSlide, totalSlides } = carouselContext.state

    return (
        <Box sx={{ ...sx }}>
            <Box sx={{
                position: "relative", borderRadius: "8px",
                border: "1px solid", borderColor: "borderGray.main", overflow: "hidden"
            }}>
                <Slider style={{}}>
                    {imgUrlPaths.map((elem, index) => {
                        return (
                            <Slide index={index} key={index}>
                                <Box sx={{
                                    width: "100%", aspectRatio: "1 / 1", position: "relative",
                                }} >
                                    <Image
                                        src={elem} alt="アイテム写真" fill loading={index===0?"eager":"lazy"}
                                        style={{ objectFit: 'cover' }}
                                        sizes={mainImgSizes}>
                                    </Image>
                                    <a href={elem} target="_blank" rel="noopener noreferrer"
                                        aria-label={`画像 ${index + 1} を新しいタブで開く`}
                                        style={{
                                            display: "block", width: "100%", height: "100%",
                                            position: "absolute", top: 0, left: 0, zIndex: 1
                                        }}></a>
                                </Box>
                            </Slide>
                        )
                    })}
                </Slider>
                <Box sx={{
                    position: "absolute", width: "100%", height: "100%", top: 0, left: 0,
                    padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center",
                    pointerEvents: "none",

                }}>
                    <IconButton aria-label="前へ"
                        onClick={() => carouselContext.setStoreState({ currentSlide: currentSlide - 1 })}
                        disabled={!currentSlide}
                        sx={{
                            backgroundColor: "rgb(0 0 0 / 0.3)", color: "white",
                            "&:hover": { backgroundColor: "rgb(0 0 0 / 0.4)" }, pointerEvents: "auto",
                            "&:disabled": { pointerEvents: "auto", color: "gray" }
                        }}>
                        <ChevronLeftIcon sx={{ color: "inherit", }} />
                    </IconButton>
                    <IconButton aria-label="次へ"
                        onClick={() => carouselContext.setStoreState({ currentSlide: currentSlide + 1 })}
                        disabled={imgUrlPaths.length - 1 === currentSlide}
                        sx={{
                            backgroundColor: "rgb(0 0 0 / 0.3)", color: "white",
                            "&:hover": { backgroundColor: "rgb(0 0 0 / 0.4)" }, pointerEvents: "auto",
                            "&:disabled": { pointerEvents: "auto", color: "gray" }
                        }}>
                        <ChevronRightIcon sx={{ color: "inherit" }} />
                    </IconButton>
                </Box>
            </Box>
            <Box sx={{
                display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "8px",
                pt: "20px"
            }}>
                {imgUrlPaths.map((elem, index) => {
                    return (
                        <Box key={index} sx={{
                            borderRadius: "8px", border: index == currentSlide ? "2px solid" : "1px solid",
                            borderColor: index == currentSlide ? "primary.main" : "borderGray.main", overflow: "hidden",
                            filter: index == currentSlide ? "brightness(0.8)" : "none",
                            "&:hover": { filter: "brightness(0.8)" }
                        }} >
                            <button style={{
                                display: "block", width: "100%", aspectRatio: "1 / 1", position: "relative",
                                background: "none", color: "inherit", border: "none", padding: 0, font: "inherit",
                                cursor: "pointer",
                            }}
                                onClick={() => carouselContext.setStoreState({ currentSlide: index })}
                            >
                                <Image
                                    src={elem} alt="アイテム写真" fill loading="eager"
                                    style={{ objectFit: 'cover' }}
                                    sizes="(min-width: 600px) 200px 20vw">
                                </Image>
                            </button>
                        </Box>
                    )
                })}
            </Box>
        </Box>
    )
}