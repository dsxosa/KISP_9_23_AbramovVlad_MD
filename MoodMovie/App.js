
import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';

const moods = [
  {
    id: 1,
    title: 'Весёлое',
    emoji: '😄',
    description: 'Для хорошего настроения и смеха',
    color: '#30251F',
  },
  {
    id: 2,
    title: 'Грустное',
    emoji: '😔',
    description: 'Когда хочется чего-то душевного',
    color: '#202B3C',
  },
  {
    id: 3,
    title: 'Романтическое',
    emoji: '❤️',
    description: 'Истории о любви и чувствах',
    color: '#3C2433',
  },
  {
    id: 4,
    title: 'Спокойное',
    emoji: '🌿',
    description: 'Для уютного и тихого вечера',
    color: '#20352D',
  },
  {
    id: 5,
    title: 'Напряжённое',
    emoji: '🔥',
    description: 'Триллеры и неожиданные повороты',
    color: '#3B2525',
  },
  {
    id: 6,
    title: 'Приключенческое',
    emoji: '🚀',
    description: 'Путешествия и новые миры',
    color: '#282747',
  },
];

const movies = [
  {
    id: 1,
    title: 'Интерстеллар',
    year: '2014',
    genre: 'Фантастика',
    rating: '8.7',
    emoji: '🚀',
    color: '#26394D',
  },
  {
    id: 2,
    title: '1+1',
    year: '2011',
    genre: 'Драма, комедия',
    rating: '8.8',
    emoji: '🎭',
    color: '#55402D',
  },
  {
    id: 3,
    title: 'Начало',
    year: '2010',
    genre: 'Триллер',
    rating: '8.8',
    emoji: '🌀',
    color: '#293B45',
  },
  {
    id: 4,
    title: 'Ла-Ла Ленд',
    year: '2016',
    genre: 'Мелодрама',
    rating: '7.9',
    emoji: '🎹',
    color: '#513448',
  },
];

export default function App() {
  const scrollRef = useRef(null);
  const [selectedMood, setSelectedMood] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const scrollTo = (position) => {
    scrollRef.current?.scrollTo({
      y: position,
      animated: true,
    });
  };

  const toggleFavorite = (movieId) => {
    setFavorites((previous) =>
      previous.includes(movieId)
        ? previous.filter((id) => id !== movieId)
        : [...previous, movieId]
    );
  };

  const handleShowMovies = () => {
    if (!selectedMood) {
      Alert.alert(
        'Выбери настроение',
        'Сначала выбери одно из предложенных настроений.'
      );
      return;
    }

    Alert.alert(
      'Настроение выбрано',
      `Твоё настроение: ${selectedMood}. Подборка фильмов будет доступна на следующем этапе.`
    );
  };

  const handleMovieDetails = (movie) => {
    Alert.alert(
      movie.title,
      `Год выпуска: ${movie.year}\nЖанр: ${movie.genre}\nРейтинг: ${movie.rating}\n\nПодробная страница фильма будет добавлена на следующем этапе.`
    );
  };

  const openLogin = () => {
    Alert.alert('Вход', 'Экран авторизации будет добавлен на следующем этапе.');
  };

  const openRegistration = () => {
    Alert.alert(
      'Регистрация',
      'Экран регистрации будет добавлен на следующем этапе.'
    );
  };

  const displayedMovies = showFavorites
    ? movies.filter((movie) => favorites.includes(movie.id))
    : movies;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity onPress={() => {
            setShowFavorites(false);
            scrollTo(0);
          }}>
            <Text style={styles.logo}>
              Mood<Text style={styles.logoAccent}>Movie</Text>
            </Text>
          </TouchableOpacity>

          <View style={styles.navigation}>
            <TouchableOpacity
              onPress={() => {
                setShowFavorites(false);
                scrollTo(0);
              }}
            >
              <Text style={styles.navLink}>Главная</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setShowFavorites(false);
                scrollTo(1500);
              }}
            >
              <Text style={styles.navLink}>Каталог фильмов</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setShowFavorites(true);
                scrollTo(1500);
              }}
            >
              <Text style={styles.navLink}>Избранное</Text>
            </TouchableOpacity>

            {isLoggedIn ? (
              <TouchableOpacity
                onPress={() => Alert.alert('Профиль', 'Личный профиль будет добавлен позже.')}
              >
                <Text style={styles.navLink}>Профиль</Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity onPress={openLogin}>
                  <Text style={styles.navLink}>Войти</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.registerButton}
                  onPress={openRegistration}
                >
                  <Text style={styles.registerButtonText}>
                    Регистрация
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        {/* HERO */}

        <View style={styles.hero}>
          <Text style={styles.heroLabel}>
            ТВОЙ КИНОМИР
          </Text>

          <Text style={styles.heroTitle}>
            Найди фильм под своё{' '}
            <Text style={styles.accentText}>
              настроение
            </Text>
          </Text>

          <Text style={styles.heroDescription}>
            Не знаешь, что посмотреть сегодня?
            Выбери своё настроение, а MoodMovie
            подберёт фильмы, которые идеально
            подойдут именно тебе.
          </Text>

          <TouchableOpacity
            style={styles.mainButton}
            onPress={() => scrollTo(500)}
          >
            <Text style={styles.mainButtonText}>
              Подобрать фильм →
            </Text>
          </TouchableOpacity>

          <Text style={styles.heroNote}>
            ТВОЁ НАСТРОЕНИЕ — НАШ ВЫБОР
          </Text>
        </View>

        {/* MOOD SELECTION */}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionSubtitle}>
                ШАГ 01
              </Text>

              <Text style={styles.sectionTitle}>
                Какое у тебя настроение?
              </Text>
            </View>

            <Text style={styles.sectionEmoji}>🎭</Text>
          </View>

          <Text style={styles.sectionDescription}>
            Выбери состояние, которое лучше всего
            описывает твои чувства сейчас.
          </Text>

          <View style={styles.moodGrid}>
            {moods.map((mood) => {
              const isSelected = selectedMood === mood.title;

              return (
                <TouchableOpacity
                  key={mood.id}
                  style={[
                    styles.moodCard,
                    { backgroundColor: mood.color },
                    isSelected && styles.selectedMood,
                  ]}
                  onPress={() => setSelectedMood(mood.title)}
                >
                  <Text style={styles.moodEmoji}>
                    {mood.emoji}
                  </Text>

                  <Text style={styles.moodTitle}>
                    {mood.title}
                  </Text>

                  <Text style={styles.moodDescription}>
                    {mood.description}
                  </Text>

                  {isSelected && (
                    <Text style={styles.selectedText}>
                      ✓ Выбрано
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleShowMovies}
          >
            <Text style={styles.secondaryButtonText}>
              Показать фильмы →
            </Text>
          </TouchableOpacity>
        </View>

        {/* POPULAR MOVIES */}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionSubtitle}>
                ВЫБОР РЕДАКЦИИ
              </Text>

              <Text style={styles.sectionTitle}>
                {showFavorites ? 'Избранное' : 'Популярные фильмы'}
              </Text>
            </View>

            <Text style={styles.sectionEmoji}>🍿</Text>
          </View>

          <Text style={styles.sectionDescription}>
            {showFavorites
              ? 'Фильмы, которые ты сохранил.'
              : 'Фильмы, которые стоит посмотреть.'}
          </Text>

          {displayedMovies.length === 0 ? (
            <View style={styles.emptyFavorites}>
              <Text style={styles.emptyEmoji}>♡</Text>
              <Text style={styles.emptyTitle}>
                Пока здесь пусто
              </Text>
              <Text style={styles.emptyDescription}>
                Добавляй понравившиеся фильмы в избранное,
                нажимая на сердечко.
              </Text>
            </View>
          ) : (
            <View style={styles.movieGrid}>
              {displayedMovies.map((movie) => {
                const isFavorite = favorites.includes(movie.id);

                return (
                  <View
                    key={movie.id}
                    style={styles.movieCard}
                  >
                    <View
                      style={[
                        styles.moviePoster,
                        { backgroundColor: movie.color },
                      ]}
                    >
                      <Text style={styles.movieEmoji}>
                        {movie.emoji}
                      </Text>

                      <View style={styles.posterLabel}>
                        <Text style={styles.posterLabelText}>
                          MOOD MOVIE
                        </Text>
                      </View>
                    </View>

                    <View style={styles.movieInfo}>
                      <Text style={styles.movieTitle}>
                        {movie.title}
                      </Text>

                      <Text style={styles.movieGenre}>
                        {movie.year} · {movie.genre}
                      </Text>

                      <Text style={styles.movieRating}>
                        ★ {movie.rating}
                      </Text>

                      <TouchableOpacity
                        onPress={() => handleMovieDetails(movie)}
                      >
                        <Text style={styles.detailsText}>
                          Подробнее →
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.favoriteButton}
                        onPress={() => toggleFavorite(movie.id)}
                      >
                        <Text style={styles.favoriteIcon}>
                          {isFavorite ? '♥' : '♡'}
                        </Text>

                        <Text style={styles.favoriteText}>
                          {isFavorite ? 'В избранном' : 'В избранное'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* INFORMATION BLOCK */}

        <View style={styles.infoBlock}>
          <Text style={styles.infoEmoji}>🎬</Text>

          <Text style={styles.infoTitle}>
            Кино начинается с настроения
          </Text>

          <Text style={styles.infoDescription}>
            MoodMovie помогает находить фильмы
            в зависимости от твоего настроения,
            сохранять понравившиеся картины
            и получать персональные рекомендации.
          </Text>
        </View>

        {/* FOOTER */}

        <View style={styles.footer}>
          <TouchableOpacity onPress={() => scrollTo(0)}>
            <Text style={styles.logo}>
              Mood<Text style={styles.logoAccent}>Movie</Text>
            </Text>
          </TouchableOpacity>

          <Text style={styles.footerDescription}>
            Найди фильм под своё настроение.
          </Text>

          <View style={styles.footerLinks}>
            <TouchableOpacity onPress={() => scrollTo(0)}>
              <Text style={styles.footerLink}>Главная</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setShowFavorites(false);
                scrollTo(1500);
              }}
            >
              <Text style={styles.footerLink}>
                Каталог фильмов
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setShowFavorites(true);
                scrollTo(1500);
              }}
            >
              <Text style={styles.footerLink}>Избранное</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  'Контакты',
                  'Контактная информация будет добавлена позже.'
                )
              }
            >
              <Text style={styles.footerLink}>Контакты</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footerDivider} />

          <Text style={styles.copyright}>
            © 2026 MoodMovie. Все права защищены.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101014',
  },

  header: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    paddingHorizontal: 35,
    paddingVertical: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 20,
  },

  logo: {
    fontSize: 27,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  logoAccent: {
    color: '#FFB547',
  },

  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 22,
  },

  navLink: {
    color: '#D5D5DA',
    fontSize: 13,
    fontWeight: '600',
  },

  registerButton: {
    backgroundColor: '#FFB547',
    paddingHorizontal: 17,
    paddingVertical: 11,
    borderRadius: 9,
  },

  registerButtonText: {
    color: '#171717',
    fontWeight: '800',
    fontSize: 12,
  },

  hero: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    paddingHorizontal: 35,
    paddingTop: 95,
    paddingBottom: 105,
  },

  heroLabel: {
    color: '#FFB547',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 4,
    marginBottom: 25,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 54,
    fontWeight: '900',
    lineHeight: 66,
    maxWidth: 800,
  },

  accentText: {
    color: '#FFB547',
  },

  heroDescription: {
    color: '#A5A5AD',
    fontSize: 16,
    lineHeight: 27,
    marginTop: 22,
    maxWidth: 570,
  },

  mainButton: {
    backgroundColor: '#FFB547',
    paddingVertical: 17,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 32,
  },

  mainButtonText: {
    color: '#171717',
    fontSize: 15,
    fontWeight: '800',
  },

  heroNote: {
    color: '#666670',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
    marginTop: 27,
  },

  section: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    paddingHorizontal: 35,
    paddingTop: 55,
    paddingBottom: 55,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionSubtitle: {
    color: '#FFB547',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 12,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '800',
  },

  sectionEmoji: {
    fontSize: 34,
  },

  sectionDescription: {
    color: '#92929B',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 15,
    marginBottom: 28,
  },

  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },

  moodCard: {
    width: '31%',
    minWidth: 180,
    flexGrow: 1,
    minHeight: 165,
    borderRadius: 17,
    padding: 20,
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },

  selectedMood: {
    borderColor: '#FFB547',
  },

  moodEmoji: {
    fontSize: 34,
    marginBottom: 12,
  },

  moodTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },

  moodDescription: {
    color: '#B9B9C1',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 7,
  },

  selectedText: {
    color: '#FFB547',
    fontSize: 11,
    marginTop: 10,
    fontWeight: '800',
  },

  secondaryButton: {
    borderWidth: 1,
    borderColor: '#FFB547',
    borderRadius: 12,
    padding: 17,
    alignItems: 'center',
    marginTop: 25,
    alignSelf: 'flex-start',
    minWidth: 210,
  },

  secondaryButtonText: {
    color: '#FFB547',
    fontSize: 14,
    fontWeight: '800',
  },

  movieGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },

  movieCard: {
    backgroundColor: '#1C1C23',
    borderRadius: 16,
    overflow: 'hidden',
    width: '47%',
    minWidth: 230,
    flexGrow: 1,
  },

  moviePoster: {
    height: 190,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  movieEmoji: {
    fontSize: 65,
  },

  posterLabel: {
    position: 'absolute',
    bottom: 12,
    left: 13,
  },

  posterLabelText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 3,
  },

  movieInfo: {
    padding: 17,
  },

  movieTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },

  movieGenre: {
    color: '#92929B',
    fontSize: 12,
    marginTop: 8,
  },

  movieRating: {
    color: '#FFB547',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 12,
  },

  detailsText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 15,
  },

  favoriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 13,
  },

  favoriteIcon: {
    color: '#FFB547',
    fontSize: 22,
  },

  favoriteText: {
    color: '#B9B9C1',
    fontSize: 11,
  },

  emptyFavorites: {
    backgroundColor: '#1C1C23',
    padding: 35,
    borderRadius: 16,
    alignItems: 'center',
  },

  emptyEmoji: {
    fontSize: 40,
    color: '#FFB547',
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 12,
  },

  emptyDescription: {
    color: '#92929B',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 21,
  },

  infoBlock: {
    width: '100%',
    maxWidth: 1130,
    alignSelf: 'center',
    backgroundColor: '#242129',
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 70,
    marginHorizontal: 20,
  },

  infoEmoji: {
    fontSize: 42,
    marginBottom: 18,
  },

  infoTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },

  infoDescription: {
    color: '#A5A5AD',
    fontSize: 14,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: 15,
    maxWidth: 650,
  },

  footer: {
    backgroundColor: '#0B0B0E',
    paddingHorizontal: 35,
    paddingTop: 35,
    paddingBottom: 35,
  },

  footerDescription: {
    color: '#85858E',
    fontSize: 13,
    marginTop: 10,
  },

  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 25,
    marginTop: 28,
  },

  footerLink: {
    color: '#D5D5DA',
    fontSize: 13,
  },

  footerDivider: {
    height: 1,
    backgroundColor: '#292930',
    marginVertical: 25,
  },

  copyright: {
    color: '#696971',
    fontSize: 11,
  },
});
